// controllers/customerController.js
const Customer = require("../models/customer");
const Book = require("../models/book");

// Create a new customer
exports.createCustomer = async (req, res) => {
  try {
    const { name, email} = req.body;
    const customer = await Customer.create({ name, email});
    res.status(201).json(customer);
  } catch (err) {
    console.error("Error creating customer:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get all customers with their books
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll({ include: Book });
    res.json(customers);
  } catch (err) {
    console.error("Error fetching customers:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};








