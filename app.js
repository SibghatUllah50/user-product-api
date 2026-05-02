const express = require("express");
const userRoutes = require("./src/routes/user.routes.js"); // Sahi path: ./src/routes/...
const productRoutes = require("./src/routes/product.routes.js"); // Sahi path: ./src/routes/...

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/products", productRoutes);

module.exports = app;