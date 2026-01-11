const Customer = require("../models/Customer");
const Portfolio = require("../models/Portfolio");
const BankProduct = require("../models/BankProduct");

exports.getCustomerFullData = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findOne({ customer_id: id });
    const portfolio = await Portfolio.find({ customer_id: id });
    const products = await BankProduct.findOne({ customer_id: id });

    res.json({ customer, portfolio, products });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCustomersByRM = async (req, res) => {
  try {
    const { rmId } = req.params;

    const customers = await Customer.find({ rm_id: rmId });

    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCustomerBase = async (req, res) => {
  try {
    const customers = await Customer.find();

    const finalData = [];

    for (const cust of customers) {
      const portfolio = await Portfolio.find({ customer_id: cust.customer_id });
      const products = await BankProduct.findOne({ customer_id: cust.customer_id });
      finalData.push({
        customer: cust,
        portfolio,
        products
      });
    }

    res.json(finalData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

