// controllers/bookController.js
const Book = require("../models/book");
const Customer = require("../models/customer");

// Create a new book for a specific customer
exports.createBook = async (req, res) => {
  try {
    const { title, customer_id } = req.body;

    // Check if the customer exists
    const customer = await Customer.findByPk(customer_id);
    if (!customer) {
      return res.status(404).json({ error: "Customer not found" });
    }

    // Create the book
    const book = await Book.create({ title, customer_id });
    res.status(201).json(book);
  } catch (err) {
    console.error("Error creating book:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get all books with their associated customers
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.findAll({ include: Customer });
    res.json(books);
  } catch (err) {
    console.error("Error fetching books:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
