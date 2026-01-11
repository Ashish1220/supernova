require("dotenv").config();
const express = require("express");

const app = express();
const coreRoutes = require("./routes/core.routes");
app.use(express.json());

app.use("/api", coreRoutes);
// Health check endpoint
app.get("/health", (req, res) => {
  res.send("Core Server (Priority Engine) running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, "127.0.0.1", () => {
  console.log(`Core Server running on http://127.0.0.1:${PORT}`);
});

