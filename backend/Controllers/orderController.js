const { orderModel } = require("../model/orderModel");
const { holdingModel } = require("../model/holdingModel");
const { positionModel } = require("../model/positionsModel");
const mongoose = require("mongoose");

const createOrder = async (req, res) => {
  const name = req.body.name?.trim();
  const qty = Number(req.body.qty);
  const price = Number(req.body.price);
  const mode = req.body.mode;

  if (!name || !Number.isInteger(qty) || qty < 1 || !Number.isFinite(price) || price <= 0 || !["buy", "sell"].includes(mode)) {
    return res.status(400).json({ message: "A valid instrument, quantity, price, and mode are required" });
  }

  const session = await mongoose.startSession();
  let savedOrder;

  try {
    await session.withTransaction(async () => {
      const userId = req.user._id;
      const holding = await holdingModel.findOne({ userId, name }).session(session);

      if (mode === "sell" && (!holding || holding.qty < qty)) {
        const error = new Error("Not enough shares in this account to sell");
        error.statusCode = 409;
        throw error;
      }

      const nextQty = (holding?.qty || 0) + (mode === "buy" ? qty : -qty);
      const nextAvg = mode === "buy"
        ? (((holding?.qty || 0) * (holding?.avg || 0)) + qty * price) / nextQty
        : holding.avg;

      if (nextQty === 0) {
        await holdingModel.deleteOne({ userId, name }).session(session);
        await positionModel.deleteOne({ userId, name }).session(session);
      } else {
        const nextHolding = holding || new holdingModel({ userId, name });
        nextHolding.qty = nextQty;
        nextHolding.avg = nextAvg;
        nextHolding.price = price;
        nextHolding.net = "0.00%";
        nextHolding.day = "0.00%";
        await nextHolding.save({ session });

        const position = await positionModel.findOne({ userId, name }).session(session)
          || new positionModel({ userId, name });
        position.product = "CNC";
        position.qty = nextQty;
        position.avg = nextAvg;
        position.price = price;
        position.net = "0.00%";
        position.day = "0.00%";
        position.isLoss = false;
        await position.save({ session });
      }

      [savedOrder] = await orderModel.create(
        [{ userId, name, qty, price, mode }],
        { session },
      );
    });

    return res.status(201).json({ message: "Order placed", order: savedOrder });
  } catch (error) {
    console.error("Order save failed:", error);
    return res.status(error.statusCode || 500).json({
      message: error.statusCode ? error.message : "Unable to place order",
    });
  } finally {
    await session.endSession();
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.user._id }).sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    console.error("Orders fetch failed:", error);
    return res.status(500).json({ message: "Unable to load orders" });
  }
};

module.exports = { createOrder, getOrders };