const express = require("express");
const SparePart = require("../models/SparePart");
const StockOut = require("../models/StockOut");

const router = express.Router();

router.get("/daily-stock-status", async (_req, res) => {
  const parts = await SparePart.find().sort({ name: 1 });
  const today = new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

  const stockOutToday = await StockOut.aggregate([
    {
      $match: {
        stockOutDate: { $gte: start, $lt: end },
      },
    },
    {
      $group: {
        _id: "$sparePartId",
        todayStockOut: { $sum: "$stockOutQuantity" },
      },
    },
  ]);

  const outMap = new Map(stockOutToday.map((row) => [String(row._id), row.todayStockOut]));
  const result = parts.map((part) => {
    const todayOut = outMap.get(String(part._id)) || 0;
    return {
      spareName: part.name,
      storedQuantity: part.quantity + todayOut,
      stockOutQuantity: todayOut,
      remainingQuantity: part.quantity,
    };
  });

  res.json(result);
});

router.get("/daily-stockout", async (_req, res) => {
  const today = new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

  const rows = await StockOut.find({
    stockOutDate: { $gte: start, $lt: end },
  })
    .populate("sparePartId", "name category")
    .sort({ stockOutDate: -1 });

  res.json(rows);
});

module.exports = router;
