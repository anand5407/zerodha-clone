const express= require("express");
const router = express.Router();
const { allpositions } = require("../Controllers/allPositionsController");

router.get("/allpositions", allpositions);

module.exports = router;