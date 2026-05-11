const express = require("express");
const Salary = require("../models/Salary");
const Employee = require("../models/Employee");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { employee, department, month } = req.body;
    const existing = await Salary.findOne({ employee, month });
    if (existing) {
      return res.status(400).json({ message: "Salary for this employee and month already exists." });
    }
    const salary = await Salary.create(req.body);
    res.status(201).json(salary);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/", async (_req, res) => {
  const salaries = await Salary.find()
    .populate({
      path: "employee",
      select: "firstName lastName position",
      populate: { path: "department", select: "departmentName" },
    })
    .populate("department", "departmentName departmentCode")
    .sort({ createdAt: -1 });
  res.json(salaries);
});

router.put("/:id", async (req, res) => {
  try {
    const salary = await Salary.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!salary) {
      return res.status(404).json({ message: "Salary record not found." });
    }
    res.json(salary);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  const salary = await Salary.findByIdAndDelete(req.params.id);
  if (!salary) {
    return res.status(404).json({ message: "Salary record not found." });
  }
  res.json({ message: "Salary deleted successfully." });
});

router.get("/monthly-report", async (_req, res) => {
  const rows = await Salary.find()
    .populate("employee", "firstName lastName position")
    .populate("department", "departmentName")
    .sort({ month: -1 });

  const report = rows.map((row) => ({
    firstName: row.employee?.firstName || "",
    lastName: row.employee?.lastName || "",
    position: row.employee?.position || "",
    department: row.department?.departmentName || "",
    netSalary: row.netSalary,
    month: row.month,
  }));

  res.json(report);
});

router.get("/employees-for-salary", async (_req, res) => {
  const employees = await Employee.find()
    .populate("department", "departmentCode departmentName grossSalary totalDeduction")
    .sort({ firstName: 1 });
  res.json(employees);
});

module.exports = router;
