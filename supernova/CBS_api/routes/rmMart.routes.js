const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/rmMart.controller");

router.get("/customers/:id", ctrl.getCustomerFullData);
router.get("/rm/:rmId/customers", ctrl.getCustomersByRM);
router.get("/customer-base", ctrl.getCustomerBase);

module.exports = router;
