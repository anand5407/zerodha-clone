const express= require("express");
const router= express.Router();
const { allHoldings } = require("../Controllers/allHoldingController");
router.get("/allholdings", allHoldings);
module.exports = router;