// models/book.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Customer = require("./customer");

const Book = sequelize.define("Book", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  customerId: {
    type: DataTypes.INTEGER,
    references: {
      model: Customer,
      key: "id",
    },
    // allowNull: false,
  },
}, {
  tableName: "books",
  timestamps: true,
});

Customer.hasMany(Book, { foreignKey: "customerId", onDelete: "CASCADE" });
Book.belongsTo(Customer, { foreignKey: "customerId" });

module.exports = Book;
