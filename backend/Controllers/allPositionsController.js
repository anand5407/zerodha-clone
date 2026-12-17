const { positionModel } = require("../model/positionsModel");

const allpositions= async(req,res)=>{
           try {
                const positionsData = await positionModel.find({ userId: req.user._id });
                return res.json(positionsData);
           } catch (error) {
                console.error("Positions fetch failed:", error);
                return res.status(500).json({ message: "Unable to load positions" });
           }
}

module.exports={allpositions};