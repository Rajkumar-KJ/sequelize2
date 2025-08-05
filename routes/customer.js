// routes/customerRoutes.js
const express = require("express");
const router = express.Router();
const customerController = require("../controller/customer");

// Create a new customer
router.post("/create", customerController.createCustomer);

// Get all customers
router.get("/all", customerController.getCustomers);

module.exports = router;
