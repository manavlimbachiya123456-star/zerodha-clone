const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);


//authentications
const jwt    = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { UserModel } = require("./model/UserModel");
const verifyToken   = require("./middleware/authMiddleware");

require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const {HoldingsModel}=require('./model/HoldingsModel');
const {PositionsModel}=require('./model/PositionsModel');
const{OrdersModel}=require('./model/OrdersModel')

const PORT = process.env.PORT || 3002;
const url = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect(url)
.then(() => {
    console.log("DB CONNECTED");
})
.catch((err) => {
    console.log("DB Error:", err);
});


//app.get('/addholdings',async(req,res)=>{

//     let tempholdings=[

//          {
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

//     let newholding = new HoldingsModel({

//         name: item.name,
//         qty: item.qty,
//         avg: item.avg,
//         price: item.price,
//         net:item.net,
//         day: item.day,


//     });
// newholding.save();
// });
// res.send("done");
    
//});

// app.get('/addposition',async(req,res)=>{

//     let temppositions=[

//         {
//             product: "CNC",
//             name: "EVEREADY",
//             qty: 2,
//             avg: 316.27,
//             price: 312.35,
//             net: "+0.58%",
//             day: "-1.24%",
//             isLoss: true,
//         },
//         {
//             product: "CNC",
//             name: "JUBLFOOD",
//             qty: 1,
//             avg: 3124.75,
//             price: 3082.65,
//             net: "+10.04%",
//             day: "-1.35%",
//             isLoss: true,
//         },
//     ];


// temppositions.forEach((item)=>{

//     let newpositions = new PositionsModel({

//         product: item.product,
//         name:item.name ,
//         qty: item.qty,
//         avg: item.avg,
//         price:item.price ,
//         net: item.net,
//         day: item.day,
//         isLoss: item.isLoss,


//     });
//         newpositions.save();
//     });
//         res.send("done");






// });


app.get('/allHoldings', verifyToken, async (req, res) => {   // ← add verifyToken
  let allHoldings = await HoldingsModel.find({ userId: req.user.userId });  // ← add filter
  res.json(allHoldings);
});

app.get('/allPositions', verifyToken, async (req, res) => {  // ← add verifyToken
  let allPosition = await PositionsModel.find({ userId: req.user.userId }); // ← add filter
  res.json(allPosition);
});

app.post('/newOrder', verifyToken, async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    const userId = req.user.userId;

    // 1. Save to orders (already doing this)
    let newOrder = new OrdersModel({ name, qty, price, mode, userId });
    await newOrder.save();

    // 2. Update holdings based on mode
    if (mode === "BUY") {
      // Check if stock already exists in holdings
      const existingHolding = await HoldingsModel.findOne({ name, userId });

      if (existingHolding) {
        // Stock already in holdings → update qty and avg price
        const totalQty  = existingHolding.qty + qty;
        const totalCost = (existingHolding.avg * existingHolding.qty) + (price * qty);
        const newAvg    = totalCost / totalQty;

        await HoldingsModel.findOneAndUpdate(
          { name, userId },
          { qty: totalQty, avg: newAvg }
        );
      } else {
        // Stock not in holdings → create new holding
        let newHolding = new HoldingsModel({
          name,
          qty,
          avg:   price,
          price: price,
          net:   "0.00%",
          day:   "0.00%",
          userId,
        });
        await newHolding.save();
      }
    }

    if (mode === "SELL") {
      // Find existing holding
      const existingHolding = await HoldingsModel.findOne({ name, userId });

      if (existingHolding) {
        if (existingHolding.qty === qty) {
          // Selling all → remove from holdings completely
          await HoldingsModel.findOneAndDelete({ name, userId });
        } else {
          // Selling partial → reduce qty
          await HoldingsModel.findOneAndUpdate(
            { name, userId },
            { qty: existingHolding.qty - qty }
          );
        }
      }
    }

    res.status(200).json({ message: "Order saved successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error saving order" });
  }
});

// ── SIGNUP ──────────────────────────────────
app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 1. Check if user exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Save user
    const newUser = new UserModel({ username, email, password: hashedPassword });
    await newUser.save();

    // 4. Create token
    const token = jwt.sign(
      { userId: newUser._id, email: newUser.email, username: newUser.username},
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({ token, message: "Signup successful" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Signup failed" });
  }
});

// ── LOGIN ────────────────────────────────────
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // 2. Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    // 3. Create token
    const token = jwt.sign(
      { userId: user._id, email: user.email , username: user.username},
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({ token, message: "Login successful" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Login failed" });
  }
});

// ── PROTECTED ROUTE EXAMPLE ──────────────────
app.get("/user", verifyToken, async (req, res) => {
  const user = await UserModel.findById(req.user.userId).select("-password");
  res.json(user);
});


app.listen(PORT, () => {
    console.log(`App started on port ${PORT}`);
});