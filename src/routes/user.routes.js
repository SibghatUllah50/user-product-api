const express = require("express");
const router = express.Router();

// Sahi path: Do levels baahar ja kar data-source.js ko import karein
const { AppDataSource } = require("../../data-source");

// CREATE USER
router.post("/", async (req, res) => {
  const repo = AppDataSource.getRepository("User");
  const user = repo.create(req.body);
  await repo.save(user);
  res.json(user);
});

// GET USERS
router.get("/", async (req, res) => {
  const repo = AppDataSource.getRepository("User");

  const users = await repo.find({
    relations: ["products", "products.product"],
  });

  res.json(users);
});

// ADD PRODUCT TO USER
router.post("/:userId/product", async (req, res) => {
  const { userId } = req.params;
  const { productId, quantity } = req.body;

  const userRepo = AppDataSource.getRepository("User");
  const productRepo = AppDataSource.getRepository("Product");
  const upRepo = AppDataSource.getRepository("UserProduct");

  const user = await userRepo.findOneBy({ id: Number(userId) });
  const product = await productRepo.findOneBy({ id: productId });

  if (!user || !product) {
    return res.status(404).json({ message: "User or Product not found" });
  }

  const userProduct = upRepo.create({
    user,
    product,
    quantity,
  });

  await upRepo.save(userProduct);
  res.json(userProduct);
});

// UPDATE quantity
router.put("/:id", async (req, res) => {
  const repo = AppDataSource.getRepository("UserProduct");

  await repo.update(req.params.id, {
    quantity: req.body.quantity,
  });

  res.json({ message: "Updated" });
});

// DELETE relation
router.delete("/:id", async (req, res) => {
  const repo = AppDataSource.getRepository("UserProduct");

  await repo.delete(req.params.id);

  res.json({ message: "Deleted" });
});

module.exports = router;