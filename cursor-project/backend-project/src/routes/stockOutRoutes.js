const express = require("express");
const StockOut = require("../models/StockOut");
const SparePart = require("../models/SparePart");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { sparePartId, stockOutQuantity, stockOutUnitPrice, stockOutDate } = req.body;
    const part = await SparePart.findById(sparePartId);
    if (!part) {
      return res.status(404).json({ message: "Spare part not found" });
    }

    if (part.quantity < Number(stockOutQuantity)) {
      return res.status(400).json({ message: "Insufficient stock quantity" });
    }

    part.quantity -= Number(stockOutQuantity);
    part.totalPrice = part.quantity * part.unitPrice;
    await part.save();

    const stockOutTotalPrice = Number(stockOutQuantity) * Number(stockOutUnitPrice);
    const created = await StockOut.create({
      sparePartId,
      stockOutQuantity,
      stockOutUnitPrice,
      stockOutTotalPrice,
      stockOutDate,
    });

    return res.status(201).json(created);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.get("/", async (_req, res) => {
  const rows = await StockOut.find()
    .populate("sparePartId", "name category")
    .sort({ stockOutDate: -1 });
  res.json(rows);
});

router.put("/:id", async (req, res) => {
  try {
    const existing = await StockOut.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "StockOut record not found" });
    }

    const newQty = Number(req.body.stockOutQuantity);
    const newUnitPrice = Number(req.body.stockOutUnitPrice);
    const previousQty = existing.stockOutQuantity;

    const part = await SparePart.findById(existing.sparePartId);
    if (!part) {
      return res.status(404).json({ message: "Spare part not found" });
    }

    part.quantity += previousQty;
    if (part.quantity < newQty) {
      return res.status(400).json({ message: "Insufficient stock quantity" });
    }
    part.quantity -= newQty;
    part.totalPrice = part.quantity * part.unitPrice;
    await part.save();

    existing.stockOutQuantity = newQty;
    existing.stockOutUnitPrice = newUnitPrice;
    existing.stockOutTotalPrice = newQty * newUnitPrice;
    existing.stockOutDate = req.body.stockOutDate;
    await existing.save();

    return res.json(existing);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const existing = await StockOut.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "StockOut record not found" });
    }

    const part = await SparePart.findById(existing.sparePartId);
    if (part) {
      part.quantity += existing.stockOutQuantity;
      part.totalPrice = part.quantity * part.unitPrice;
      await part.save();
    }

    await existing.deleteOne();
    return res.json({ message: "Deleted successfully" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

module.exports = router;
