const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
  customer_id: { type: String, index: true },
  name: String,
  age: Number,
  gender: String,
  relationship_years: Number,     
  employment_type: String,        

  rm_id: { type: String, index: true },
  branch_id: String,

  segment: { type: String, enum: ["Retail", "HNI", "SME", "Corporate"] },
  profession: String,
  business_type: String, 

  city: String,
  state: String,
  pincode: String,

  monthly_income: Number,
  income_band: String,
  net_worth_band: String, // ADDED: To match seeder
  estimated_net_worth: Number,

  avg_balance_30d: Number,
  avg_balance_90d: Number,
  balance_trend_pct: Number, 

  monthly_credit: Number,
  monthly_debit: Number,
  cash_surplus: Number, 

  total_loan_outstanding: Number,
  emi_amount: Number,
  emi_to_income_ratio: Number,
  missed_emi_last_3m: Number,
  loan_types: [String], 

  has_savings: Boolean,
  has_credit_card: Boolean,
  has_home_loan: Boolean,
  has_car_loan: Boolean,
  has_fd: Boolean,
  has_mutual_fund: Boolean,
  has_insurance: Boolean,
  total_products_count: Number,
  digital_active: Boolean, // ADDED: To match seeder

  mf_value: Number,
  equity_value: Number,
  last_trade_days_ago: Number,
  portfolio_volatility: Number,
  risk_profile: { type: String, enum: ["Low", "Medium", "High"] },

  app_logins_30d: Number,
  last_branch_visit_days: Number,
  last_rm_contact_days: Number,
  last_contact_days: Number, // ADDED: To match seeder
  call_center_tickets_90d: Number,
  complaints_last_6m: Number, // ADDED: To match seeder

  employer_news_flag: Boolean,
  social_intent_flag: Boolean,
  sector_exposure: [String], 

  risk_score: Number,
  value_score: Number,
  opportunity_score: Number,
  engagement_risk_score: Number,
  product_gap_score: Number,

  primary_bucket: String,  
  tags: [String],          

  last_scored_at: Date
}, { timestamps: true });

module.exports = mongoose.model("Customer", CustomerSchema);