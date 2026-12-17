require('dotenv').config();
const express = require("express");
const mongoose=require("mongoose")
const orderRoute= require("./Routes/orderRoute")
const allHoldingRoute= require("./Routes/allHoldingRoute");
const allPositionsRote= require("./Routes/allPositionsRoute");
const authRoute=require("./Routes/authRoute");
const authMiddleware = require("./Middlewares/authMiddleware");


const cors = require("cors");
const cookieParser = require("cookie-parser");

const app= express();
const allowedOrigins = [
  process.env.FRONTEND_ORIGIN,
  process.env.DASHBOARD_ORIGIN,
  "https://zerodha-clone-iota-woad.vercel.app",
  "https://zerodha-clone-pz73.vercel.app",
  "http://localhost:5175",
  "http://localhost:5174",
].filter(Boolean);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error(`Origin not allowed by CORS: ${origin}`));
  },
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

const port = process.env.PORT || 3003;
const dbURL = process.env.MONGODB_URI;

async function startServer() {
  try {
    await mongoose.connect(dbURL);
    console.log("db connected");
    app.listen(port, () => {
      console.log(`server is running on port ${port}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exitCode = 1;
  }
}

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/",authRoute);
app.use(authMiddleware);
app.use("/", orderRoute);
app.use("/",allHoldingRoute);
app.use("/",allPositionsRote);

startServer();





// app.get("/addHoldings",async(req,res)=>{
// const tempholdings = [
//   {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
//   {
//     name: "SGBMAY29",
//     qty: 2,
//     avg: 4727.0,
//     price: 4719.0,
//     net: "-0.17%",
//     day: "+0.15%",
//   },
//   {
//     name: "TATAPOWER",
//     qty: 5,
//     avg: 104.2,
//     price: 124.15,
//     net: "+19.15%",
//     day: "-0.24%",
//     isLoss: true,
//   },
//   {
//     name: "TCS",
//     qty: 1,
//     avg: 3041.7,
//     price: 3194.8,
//     net: "+5.03%",
//     day: "-0.25%",
//     isLoss: true,
//   },
//   {
//     name: "WIPRO",
//     qty: 4,
//     avg: 489.3,
//     price: 577.75,
//     net: "+18.08%",
//     day: "+0.32%",
//   },
// ];
// tempholdings.forEach((item)=>{
//     let newHolding=new holdingModel({
//     name: item.name ,
//     qty:item.qty,
//     avg: item.avg ,
//     price: item.price,
//     net: item.net ,
//     day: item.day,
//     })
//     newHolding.save();
// });
// res.send("done");
// })

// app.get("/addPositions", async(req,res)=>{
//     const tempPositon=[
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ]
// tempPositon.forEach((obj)=>{
//     let newPosition=new positionModel({
//     product: obj.product,
//     name: obj.name,
//     qty: obj.qty,
//     avg: obj.avg,
//     price: obj.price,
//     net: obj.net,
//     day: obj.day,
//     isLoss: obj.isLoss,
//     })
//     newPosition.save();
// })
// res.send("done");
// })