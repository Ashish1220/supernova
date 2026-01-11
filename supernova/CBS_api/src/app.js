const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/db");

const rmMartRoutes = require("./routes/rmMart.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/rm-mart", rmMartRoutes);

app.listen(4000, () => {
  console.log("RM MART API running on port 4000");
});
