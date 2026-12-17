const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
        name: { type: String, required: true, trim: true },
        qty: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true, min: 0 },
        mode: { type: String, required: true, enum: ["buy", "sell"] },
    },
    { timestamps: true },
);

module.exports={orderSchema};