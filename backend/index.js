require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoute = require("./routes/AuthRoute");
const { requireAuth } = require("./middlewares/AuthMiddleware"); // ✅ 1. Import requireAuth (check folder/file capitalization matches yours)
const HoldingsModel = require("./model/HoldingsModel");
const PositionsModel = require("./model/PositionsModel");
const OrdersModel = require("./model/OrdersModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

// 1. Updated CORS with credentials enabled for cookies/auth
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
  ...(process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(",")
        .map((url) => url.trim())
        .filter(Boolean)
    : []),
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-auth-token"],
    credentials: true,
  }),
);



// // 2. Parse cookies and JSON request bodies
app.use(cookieParser());
app.use(bodyParser.json());

app.listen(PORT, () => {
  console.log("App started!");
  mongoose.connect(uri);
  console.log("DB connected");
});

app.use("/", authRoute);

// // Adding holdingsdata to database, using save

// app.get("/addHoldings", async (req, res) => {
//   let tempHoldings = [
//     {
//       name: "BHARTIARTL",
//       qty: 2,
//       avg: 538.05,
//       price: 541.15,
//       net: "+0.58%",
//       day: "+2.99%",
//     },
//     {
//       name: "HDFCBANK",
//       qty: 2,
//       avg: 1383.4,
//       price: 1522.35,
//       net: "+10.04%",
//       day: "+0.11%",
//     },
//     {
//       name: "HINDUNILVR",
//       qty: 1,
//       avg: 2335.85,
//       price: 2417.4,
//       net: "+3.49%",
//       day: "+0.21%",
//     },
//     {
//       name: "INFY",
//       qty: 1,
//       avg: 1350.5,
//       price: 1555.45,
//       net: "+15.18%",
//       day: "-1.60%",
//       isLoss: true,
//     },
//     {
//       name: "ITC",
//       qty: 5,
//       avg: 202.0,
//       price: 207.9,
//       net: "+2.92%",
//       day: "+0.80%",
//     },
//     {
//       name: "KPITTECH",
//       qty: 5,
//       avg: 250.3,
//       price: 266.45,
//       net: "+6.45%",
//       day: "+3.54%",
//     },
//     {
//       name: "M&M",
//       qty: 2,
//       avg: 809.9,
//       price: 779.8,
//       net: "-3.72%",
//       day: "-0.01%",
//       isLoss: true,
//     },
//     {
//       name: "RELIANCE",
//       qty: 1,
//       avg: 2193.7,
//       price: 2112.4,
//       net: "-3.71%",
//       day: "+1.44%",
//     },
//     {
//       name: "SBIN",
//       qty: 4,
//       avg: 324.35,
//       price: 430.2,
//       net: "+32.63%",
//       day: "-0.34%",
//       isLoss: true,
//     },
//     {
//       name: "SGBMAY29",
//       qty: 2,
//       avg: 4727.0,
//       price: 4719.0,
//       net: "-0.17%",
//       day: "+0.15%",
//     },
//     {
//       name: "TATAPOWER",
//       qty: 5,
//       avg: 104.2,
//       price: 124.15,
//       net: "+19.15%",
//       day: "-0.24%",
//       isLoss: true,
//     },
//     {
//       name: "TCS",
//       qty: 1,
//       avg: 3041.7,
//       price: 3194.8,
//       net: "+5.03%",
//       day: "-0.25%",
//       isLoss: true,
//     },
//     {
//       name: "WIPRO",
//       qty: 4,
//       avg: 489.3,
//       price: 577.75,
//       net: "+18.08%",
//       day: "+0.32%",
//     },
//   ];

//   tempHoldings.forEach((item) => {
//     let newHolding = new HoldingsModel({
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.day,
//       day: item.day,
//     });

//     newHolding.save();
//   });
//   res.send("Done!");
// });

//Adding PositionsData to database

// app.get("/addPositions", async (req, res) => {
//   let tempPositions = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

//   tempPositions.forEach((item) => {
//     let newPosition = new PositionsModel({
//       product: item.product,
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//       isLoss: item.isLoss,
//     });

//     newPosition.save();
//   });
//   res.send("Done!");
// });

// Adding initial holdings and orders data for first user

// app.get("/addDemoData", requireAuth, async (req, res) => {
//   const userId = req.user.id;

//   const existing = await HoldingsModel.countDocuments({ userId });
//   if (existing > 0) {
//     return res.send("Demo data already exists for this account.");
//   }

//   const demoHoldings = [
//     { name: "BHARTIARTL", qty: 2, avg: 538.05, price: 541.15, net: "+0.58%", day: "+2.99%" },
//     { name: "HDFCBANK", qty: 2, avg: 1383.4, price: 1522.35, net: "+10.04%", day: "+0.11%" },
//     { name: "HINDUNILVR", qty: 1, avg: 2335.85, price: 2417.4, net: "+3.49%", day: "+0.21%" },
//     { name: "INFY", qty: 1, avg: 1350.5, price: 1555.45, net: "+15.18%", day: "-1.60%", isLoss: true },
//     { name: "ITC", qty: 5, avg: 202.0, price: 207.9, net: "+2.92%", day: "+0.80%" },
//     { name: "KPITTECH", qty: 5, avg: 250.3, price: 266.45, net: "+6.45%", day: "+3.54%" },
//     { name: "M&M", qty: 2, avg: 809.9, price: 779.8, net: "-3.72%", day: "-0.01%", isLoss: true },
//     { name: "RELIANCE", qty: 1, avg: 2193.7, price: 2112.4, net: "-3.71%", day: "+1.44%" },
//     { name: "SBIN", qty: 4, avg: 324.35, price: 430.2, net: "+32.63%", day: "-0.34%", isLoss: true },
//     { name: "SGBMAY29", qty: 2, avg: 4727.0, price: 4719.0, net: "-0.17%", day: "+0.15%" },
//     { name: "TATAPOWER", qty: 5, avg: 104.2, price: 124.15, net: "+19.15%", day: "-0.24%", isLoss: true },
//     { name: "TCS", qty: 1, avg: 3041.7, price: 3194.8, net: "+5.03%", day: "-0.25%", isLoss: true },
//     { name: "WIPRO", qty: 4, avg: 489.3, price: 577.75, net: "+18.08%", day: "+0.32%" },
//   ].map((item) => ({ ...item, userId }));

//   const demoPositions = [
//     { product: "CNC", name: "EVEREADY", qty: 2, avg: 316.27, price: 312.35, net: "+0.58%", day: "-1.24%", isLoss: true },
//     { product: "CNC", name: "JUBLFOOD", qty: 1, avg: 3124.75, price: 3082.65, net: "+10.04%", day: "-1.35%", isLoss: true },
//   ].map((item) => ({ ...item, userId }));

//   await HoldingsModel.insertMany(demoHoldings);
//   await PositionsModel.insertMany(demoPositions);

//   res.send("Demo holdings and positions added for this account!");
// });

// ✅ 2. Filter all GET routes by logged-in user's ID

app.get("/allHoldings", requireAuth, async (req, res) => {
  let allHoldings = await HoldingsModel.find({ userId: req.user.id });
  res.json(allHoldings);
});

app.get("/allPositions", requireAuth, async (req, res) => {
  let allPositions = await PositionsModel.find({ userId: req.user.id });
  res.json(allPositions);
});

// ✅ 3. Protect POST /newOrder and scope SELL, ORDER, and BUY to req.user.id

app.post("/newOrder", requireAuth, async (req, res) => {
  const { name, mode, product } = req.body;
  const orderQty = Number(req.body.qty);
  const orderPrice = Number(req.body.price);
  const userId = req.user.id;
  const selectedProduct = product === "MIS" ? "MIS" : "CNC";

  if (orderQty <= 0 || orderPrice <= 0) {
    return res.status(400).send("Quantity and price must be greater than 0");
  }

  // Handle SELL logic first so we don't save invalid orders
  if (mode === "SELL") {
    if (selectedProduct === "MIS") {
      let existingPosition = await PositionsModel.findOne({ userId, name });

      if (!existingPosition || existingPosition.qty < orderQty) {
        return res
          .status(400)
          .send("Insufficient MIS positions to sell this quantity");
      }

      if (existingPosition.qty === orderQty) {
        await PositionsModel.deleteOne({ userId, name });
      } else {
        existingPosition.qty -= orderQty;
        await existingPosition.save();
      }
    } else {
      let existingHolding = await HoldingsModel.findOne({ userId, name });

      if (!existingHolding || existingHolding.qty < orderQty) {
        return res
          .status(400)
          .send("Insufficient CNC holdings to sell this quantity");
      }

      if (existingHolding.qty === orderQty) {
        await HoldingsModel.deleteOne({ userId, name });
      } else {
        existingHolding.qty -= orderQty;
        await existingHolding.save();
      }
    }
  }

  // Save to Orders collection tied to this user
  let newOrder = new OrdersModel({
    userId,
    name,
    qty: orderQty,
    price: orderPrice,
    mode,
    product: selectedProduct, // "CNC" or "MIS"
  });
  await newOrder.save();

  // Handle BUY logic routed by product ("MIS" -> Positions, "CNC" -> Holdings)
  if (mode === "BUY") {
    if (selectedProduct === "MIS") {
      let existingPosition = await PositionsModel.findOne({ userId, name });

      if (existingPosition) {
        let totalQty = existingPosition.qty + orderQty;
        let newAvg =
          (existingPosition.avg * existingPosition.qty +
            orderPrice * orderQty) /
          totalQty;

        existingPosition.qty = totalQty;
        existingPosition.avg = Number(newAvg.toFixed(2));
        existingPosition.price = orderPrice;
        existingPosition.product = "MIS";
        existingPosition.isLoss = existingPosition.price < existingPosition.avg;
        await existingPosition.save();
      } else {
        let newPosition = new PositionsModel({
          userId,
          product: "MIS",
          name,
          qty: orderQty,
          avg: orderPrice,
          price: orderPrice,
          day: "+0.00%",
          isLoss: false,
        });
        await newPosition.save();
      }
    } else {
      let existingHolding = await HoldingsModel.findOne({ userId, name });

      if (existingHolding) {
        let totalQty = existingHolding.qty + orderQty;
        let newAvg =
          (existingHolding.avg * existingHolding.qty + orderPrice * orderQty) /
          totalQty;

        existingHolding.qty = totalQty;
        existingHolding.avg = Number(newAvg.toFixed(2));
        existingHolding.price = orderPrice;
        await existingHolding.save();
      } else {
        let newHolding = new HoldingsModel({
          userId,
          name,
          qty: orderQty,
          avg: orderPrice,
          price: orderPrice,
          net: "+0.00%",
          day: "+0.00%",
        });
        await newHolding.save();
      }
    }
  }

  res.send("Order saved!");
});

// ✅ 4. Get only the logged-in user's saved orders

app.get("/allOrders", requireAuth, async (req, res) => {
  let allOrders = await OrdersModel.find({ userId: req.user.id });
  res.json(allOrders);
});
