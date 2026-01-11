const mongoose = require("mongoose");

const PortfolioSchema = new mongoose.Schema({
  customer_id: { type: String, index: true },
  symbol: String,
  exchange: String, 
  quantity: Number,
  avg_buy_price: Number,
  last_price: Number,           
  market_value: Number,         
  pnl_percent: Number, // RENAMED: from pnl_pct to match seeder
  product_type: { 
    type: String, 
    enum: ["EQUITY", "MF", "ETF", "BOND"] 
  },
  sector: String,
  volatility: Number, // RENAMED: from volatility_score to match seeder
  last_updated: Date,
  risk_level: String,   
  holding_percent: Number 
}, { timestamps: true });

module.exports = mongoose.model("Portfolio", PortfolioSchema);