const express = require("express");
const SparePart = require("../models/SparePart");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, category, quantity, unitPrice } = req.body;
    const totalPrice = Number(quantity) * Number(unitPrice);
    const record = await SparePart.create({
      name,
      category,
      quantity,
      unitPrice,
      totalPrice,
    });
    return res.status(201).json(record);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.get("/", async (_req, res) => {
  const items = await SparePart.find().sort({ createdAt: -1 });
  res.json(items);
});

module.exports = router;
