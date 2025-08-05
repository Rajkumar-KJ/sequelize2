

// routes/bookRoutes.js
const express = require("express");
const router = express.Router();
const bookController = require("../controller/book");

// Create a new book
router.post("/create", bookController.createBook);

// Get all books with customer info
router.get("/all", bookController.getBooks);

module.exports = router;
