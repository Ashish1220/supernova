const axios = require("axios");

const YahooFinance = require("yahoo-finance2").default;

// 1. Instantiate with 'suppressNotices' to hide the survey message
const yahooFinance = new YahooFinance({ suppressNotices: ["yahooSurvey"] });

async function getStockPrice(symbol) {
  try {
    // 2. Fix Symbol Logic: Only add .NS if it doesn't already have a suffix
    const formattedSymbol = (symbol.includes(".") || symbol.includes(":")) 
      ? symbol 
      : `${symbol}.NS`;

    const quote = await yahooFinance.quote(formattedSymbol);

    // 3. Add a check to ensure 'quote' is defined before reading properties
    if (!quote || typeof quote.regularMarketPrice === 'undefined') {
      console.warn(`⚠️ Quote found for ${formattedSymbol} but price is missing.`);
      return null; 
    }

    return quote;
  } catch (error) {
    console.error(`❌ Error fetching price for ${symbol}:`, error.message);
    return null;
  }
}


function calculateRiskScore(products, portfolio) {
  let score = 0;
  console.log(portfolio)
  // EMI burden
  if (products.loan_emi_percent >= 50) score += 30;
  else if (products.loan_emi_percent >= 35) score += 20;

  // Missed payments
  if (products.missed_payments_6m >= 2) score += 25;
  else if (products.missed_payments_6m === 1) score += 10;

  // Overdraft behavior
  if (products.overdraft_count >= 3) score += 15;

  // Low balance vs expenses
  if (products.avg_balance < 25000) score += 15;
  // High-risk portfolio exposure
  const riskyHoldings = portfolio.filter(p => p.risk_level === "HIGH");
  if (riskyHoldings.length > 0) score += 10;

  return Math.min(score, 100);
}


function calculateValueScore(customer, products, portfolio) {
  let score = 0;


  // Balance strength
  if (products.avg_balance >= 200000) score += 25;
  else if (products.avg_balance >= 100000) score += 15;

  // Monthly inflow (salary / business)
  if (products.monthly_credit >= 150000) score += 20;
  else if (products.monthly_credit >= 80000) score += 10;

  // Product depth
  if (products.total_products >= 4) score += 15;
  else if (products.total_products >= 2) score += 8;

  // Relationship age
  if (customer.relationship_years >= 5) score += 15;
  else if (customer.relationship_years >= 2) score += 8;

  const portfolioValue = portfolio.reduce(
    (sum, p) => sum + p.quantity * p.avg_buy_price,
    0
  );

  if (portfolioValue >= 300000) score += 15;
  else if (portfolioValue >= 150000) score += 8;

  return Math.min(score, 100);
}

function calculateOpportunityScore(products, portfolio) {
  let score = 0;


  if (!products.has_fd && products.avg_balance >= 75000) score += 25;

  if (!products.has_cc && products.monthly_credit >= 50000) score += 15;

  if (!products.has_loan && products.salary_account) score += 15;

  if (products.total_products <= 1) score += 15;

  if (portfolio.length === 0) score += 20;

  return Math.min(score, 100);
}

function calculateCPI(risk, value, opportunity) {
  return Math.round(
    0.4 * risk + 0.35 * value + 0.25 * opportunity
  );
}

function assignBucket(scores) {
  if (scores.risk >= 70) return "AT_RISK";

  if (scores.value >= 70 && scores.risk < 50)
    return "HIGH_VALUE";

  if (scores.opportunity >= 60)
    return "UNDER_PENETRATED";

  if (scores.value >= 40 && scores.risk < 40)
    return "GROWTH_POTENTIAL";

  return "STABLE";
}


function pre_process_rm_id(rmId) {
  // Implement any necessary preprocessing for rmId
  return rmId.toUpperCase();
}

exports.getPriorityCustomers = async (req, res) => {
  try {
    let { rmId } = req.params;

    rmId = pre_process_rm_id(rmId);

    let customers = [];
    try {
      const cbsRes = await axios.get(`${process.env.CBS_BASE_URL}/rm/${rmId}/customers`);
      customers = cbsRes.data;
    } catch (err) {
      console.error(`[CBS] Failed to fetch customers for RM ${rmId}: ${err.message}`);
      return res.status(500).json({ error: "Unable to fetch customers from CBS" });
    }

    const priorityList = [];

    // 2️⃣ Loop through customers
    for (const customer of customers) {
      let portfolio = [];
      let products = {};
      let customerDataFailed = false;

      // Fetch customer-base (portfolio + products)
      try {
        const baseRes = await axios.get(`${process.env.CBS_BASE_URL}/customers/${customer.customer_id}`);
        portfolio = baseRes.data.portfolio || [];
        products = baseRes.data.products || {};
      } catch (err) {
        console.error(`[CBS] Failed to fetch base info for ${customer.customer_id}: ${err.message}`);
        customerDataFailed = true;
      }

      const riskScore = calculateRiskScore(products, portfolio);
      const valueScore = calculateValueScore(customer,products, portfolio);
      const opportunityScore = calculateOpportunityScore(products, portfolio);

      const cpi = calculateCPI(riskScore, valueScore, opportunityScore);

      const bucket = assignBucket({
        risk: riskScore,
        value: valueScore,
        opportunity: opportunityScore
      });

      let tags = [];

      if (riskScore >= 60) tags.push("High Financial Stress");
      if (valueScore >= 70) tags.push("High Net Worth Potential");
      if (opportunityScore >= 60) tags.push("Cross-sell Opportunity");
      if (portfolio.length === 1) tags.push("Low Diversification");
      if (!products.has_fd && products.avg_balance > 100000) tags.push("FD Upsell Candidate");

      if (bucket === "STABLE") tags.push("Relationship Maintenance");

      if (products.salary_account) tags.push("Salary Account Holder");

      if (!products.has_fd && products.avg_balance >= 50000)
        tags.push("Savings to Investment Conversion Opportunity");

      if (portfolio.length >= 2)
        tags.push("Active Investor");

      const stockPrices = await getStockPrice(['INFY.NS','TCS.NS']);

      console.log(stockPrices)
      priorityList.push({
        customer_id: customer.customer_id,
        name: customer.name,
        scores: {
          risk: riskScore,
          value: valueScore,
          opportunity: opportunityScore,
          cpi
        },
        bucket,
        tags
    });

    }


    res.json(priorityList);
  } catch (err) {
    console.error("Unexpected error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
};
