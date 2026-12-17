const express= require("express");
const router= express.Router();

const { createOrder, getOrders } = require("../Controllers/orderController");
router.post("/placeorder",createOrder);
router.get("/orders", getOrders);
module.exports = router;
