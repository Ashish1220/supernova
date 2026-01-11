const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/core.controller");

// Priority Engine endpoint
router.get("/priority/:rmId", ctrl.getPriorityCustomers);

module.exports = router;
