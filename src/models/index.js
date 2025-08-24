const sequelize = require("../config/database");
const User = require("./User");
const Restaurant = require("./Restaurant");
const Like = require("./Like");
const Review = require("./Review");
const Order = require("./Order");

// Sync bảng
sequelize.sync({ alter: true })
  .then(() => console.log("✅ All tables synced!"))
  .catch(err => console.error(err));

module.exports = { User, Restaurant, Like, Review, Order };
