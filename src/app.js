const express = require("express");
const bodyParser = require("body-parser");

const likeRoutes = require("./routes/likeRoutes");
// const reviewRoutes = require("./routes/reviewRoutes");
// const orderRoutes = require("./routes/orderRoutes");

const app = express();
app.use(bodyParser.json());

// Middleware log request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - Body:`, req.body);
  next();
});

// Route test nhanh
app.get("/", (req, res) => res.send("Hello, Food API!"));

// Mount API routes
app.use("/api/likes", likeRoutes);
// app.use("/api/reviews", reviewRoutes);
// app.use("/api/orders", orderRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
