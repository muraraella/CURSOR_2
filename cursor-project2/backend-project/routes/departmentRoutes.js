const express = require("express");
const Department = require("../models/Department");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/", async (_req, res) => {
  const departments = await Department.find().sort({ departmentCode: 1 });
  res.json(departments);
});

module.exports = router;
