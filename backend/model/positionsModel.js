const mongoose = require("mongoose");
const { positionsSchema } = require("../schemas/positionsSchema");
const positionModel = mongoose.model("position", positionsSchema);
module.exports={positionModel}