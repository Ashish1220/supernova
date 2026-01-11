require("dotenv").config();
require("../config/db");

const Customer = require("../models/Customer");
const Portfolio = require("../models/Portfolio");
const BankProduct = require("../models/BankProduct");

async function seed() {

  // ---------------- CUSTOMERS ----------------
  await Customer.insertMany([
    {
    customer_id: "C104",
    name: "RISKY_CUSTOMER",
    risk_profile: "Medium",
    income_band: "High",
    net_worth_band: "Mid",
    segment: "Retail",
    rm_id: "RM01",
    city: "PATIALA",
    last_contact_days: 15,
    digital_active: true,
    complaints_last_6m: 10,
    relationship_years: 3
  },

  ]);


  // ---------------- PORTFOLIO ----------------
await Portfolio.insertMany([
  { customer_id: "C104", symbol: "IDFC", quantity: 20, avg_buy_price: 80, market_value: 1600, product_type: "EQUITY", sector: "BANKING", risk_level: "HIGH" },
  { customer_id: "C104", symbol: "TESLA", quantity: 30, avg_buy_price: 3200, market_value: 96000, product_type: "EQUITY", sector: "IT", risk_level: "HIGH" }
]);

  // ---------------- BANK PRODUCTS ----------------
  await BankProduct.insertMany([
  {
    customer_id: "C104",
    has_loan: true,
    has_cc: false,
    has_fd: true,
    salary_account: false,
    loan_emi_percent: 60,
    avg_balance: 24000,
    missed_payments_6m: 10,
    credit_utilization: 35,
    relationship_tenure_yrs: 10,
    overdraft_count : 3,
    monthly_credit: 50000,
    total_products: 4
  },

  ]);

  console.log("✅ RM DATA MART SEEDED (REALISTIC BANK SCENARIOS)");
  process.exit();
}

seed();
