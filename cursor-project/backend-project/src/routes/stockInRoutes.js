const express = require("express");
const StockIn = require("../models/StockIn");
const SparePart = require("../models/SparePart");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { sparePartId, stockInQuantity, stockInDate } = req.body;
    const part = await SparePart.findById(sparePartId);
    if (!part) {
      return res.status(404).json({ message: "Spare part not found" });
    }

    part.quantity += Number(stockInQuantity);
    part.totalPrice = part.quantity * part.unitPrice;
    await part.save();

    const stockIn = await StockIn.create({
      sparePartId,
      stockInQuantity,
      stockInDate,
    });

    return res.status(201).json(stockIn);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.get("/", async (_req, res) => {
  const rows = await StockIn.find()
    .populate("sparePartId", "name category")
    .sort({ stockInDate: -1 });
  res.json(rows);
});

module.exports = router;
