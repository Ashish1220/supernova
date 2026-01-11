const mongoose = require("mongoose");

const BankProductSchema = new mongoose.Schema({
  customer_id: { type: String, index: true },

  // ===== Accounts =====
  has_savings: Boolean,
  has_salary_account: Boolean,
  salary_account: Boolean, // ADDED: To match seeder
  avg_balance: Number,     // ADDED: To match seeder
  avg_balance_30d: Number,
  avg_balance_90d: Number,
  balance_trend_pct: Number,

  // ===== Credit =====
  has_loan: Boolean,
  loan_types: [String],      
  total_loan_outstanding: Number,
  emi_amount: Number,
  emi_to_income_ratio: Number,
  loan_emi_percent: Number,   // ADDED: To match seeder
  missed_emi_last_3m: Number,
  missed_payments_3m: Number, // ADDED: To match seeder
  
  // ===== Cards =====
  has_cc: Boolean,
  cc_utilization_pct: Number,
  credit_utilization: Number, // ADDED: To match seeder

  // ===== Deposits =====
  has_fd: Boolean,
  fd_value: Number,

  // ===== Relationship =====
  relationship_tenure_yrs: Number, // ADDED: To match seeder
  total_products_count: Number,
  total_products: Number,       
  missed_payments_6m: Number,
  monthly_credit: Number,
  total_products_count: Number,     // Savings, Salary, CC, FD
  total_products_value: Number // avg_balance_30d + FD + portfolio_value
}, { timestamps: true });

module.exports = mongoose.model("BankProduct", BankProductSchema);
