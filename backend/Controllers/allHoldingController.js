const {holdingModel}=require("../model/holdingModel");
const allHoldings=async(req,res)=>{
    try {
        const holdingData = await holdingModel.find({ userId: req.user._id });
        return res.json(holdingData);
    } catch (error) {
        console.error("Holdings fetch failed:", error);
        return res.status(500).json({ message: "Unable to load holdings" });
    }
}
module.exports={allHoldings};