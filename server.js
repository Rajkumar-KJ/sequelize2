// server.js
const express = require("express");
const app = express();
require("dotenv").config();
const sequelize = require("./config/db");
const bookRoutes = require("./routes/book");
const customerRoutes = require("./routes/customer");
const Book = require("./models/book");
const Customer = require("./models/customer");

// Middleware
app.use(express.json());

// Routes
app.use("/api/books", bookRoutes);
app.use("/api/customers", customerRoutes);

// Test DB connection and sync models
sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected...");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

// Sync models and start server
sequelize
  .sync({ alter: true }) // You can use { force: true } to drop and recreate tables
  .then(() => {
    console.log("Database synced");
    app.listen(3000, () => {
      console.log("Server is running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("Error syncing database:", err);
  });
