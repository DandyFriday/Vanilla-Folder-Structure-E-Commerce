const authRoutes = require("../routes/authRoutes");
const userRoutes = require("../routes/userRoutes");
const productRoutes = require("../routes/productRoutes");
const favoriteRoutes = require("../routes/favoriteRoutes");
const orderRoutes = require("../routes/orderRoutes");

module.exports = (app) => {
  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/products", productRoutes);
  app.use("/api/favorites", favoriteRoutes);
  app.use("/api/orders", orderRoutes);
};