require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const rmMartRoutes = require("./routes/rmMart.routes");

const app = express();
app.use(express.json());
app.use("/api/rm-mart", rmMartRoutes);
app.use(express.json());

// ✅ Mongo Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("RM MART CBS API is running 🚀");
});


// TODO: add routes later
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
