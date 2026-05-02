const express = require("express");
const router = express.Router();

// Sahi path: Do levels baahar ja kar data-source.js ko import karein
const { AppDataSource } = require("../../data-source");

// CREATE PRODUCT
router.post("/", async (req, res) => {
  const repo = AppDataSource.getRepository("Product");
  const product = repo.create(req.body);
  await repo.save(product);
  res.json(product);
});

// GET PRODUCTS
router.get("/", async (req, res) => {
  const repo = AppDataSource.getRepository("Product");

  const products = await repo.find({
    relations: ["users", "users.user"],
  });

  res.json(products);
});

module.exports = router;