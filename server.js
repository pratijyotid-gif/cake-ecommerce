const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let users = [];

// EMAIL CONFIG
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "pratijyotid@gmail.com",
    pass: "rcov edgx nejw nzzp"
  }
});

// SIGNUP
app.post("/signup", (req, res) => {
  users.push(req.body);
  res.send({success:true});
});

// LOGIN
app.post("/login", (req, res) => {
  const user = users.find(u =>
    u.email === req.body.email && u.password === req.body.password
  );

  if(user){
    transporter.sendMail({
      from: "Cake Shop",
      to: "pratijyotid@gmail.com",
      subject: "User Logged In",
      text: `User ${user.email} has logged in successfully.`
    });
    res.send({success:true});
  } else {
    res.send({success:false});
  }
});
// ✅ ✅ ✅ ADD THIS PART (ORDER EMAIL)
app.post("/order", (req, res) => {

  console.log("✅ Order received:", req.body); // DEBUG

  const user = req.body.user;
  const cakes = req.body.cakes;
  const address = req.body.address;

  transporter.sendMail({
    from: "Cake Shop <pratijyotid@gmail.com>",
    to: "pratijyotid@gmail.com",
    subject: "✅ New Cake Order Received",
    text:
`Customer Email:
${user}

Ordered Cakes:
${cakes.join(", ")}

Customer Delivery Address:
${address}

Order Status: Confirmed`
  });

  res.send({ success: true });
});

app.listen(3000, () => console.log("Server running on port 3000"));
