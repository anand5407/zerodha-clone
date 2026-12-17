const mongoose = require("mongoose");
const positionsSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    product: { type: String, default: "CNC" },
    name: { type: String, required: true, trim: true },
    qty: { type: Number, required: true, min: 1 },
    avg: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
    net: { type: String, default: "0.00%" },
    day: { type: String, default: "0.00%" },
    isLoss: { type: Boolean, default: false },
})
module.exports={positionsSchema};