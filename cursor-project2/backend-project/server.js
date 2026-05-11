const express = require("express");
const cors = require("cors");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const getMongoUri = require("./config/mongoUri");
const Department = require("./models/Department");
const authRoutes = require("./routes/authRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const salaryRoutes = require("./routes/salaryRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

/** Vite often uses 5173+, so allow common dev origins plus FRONTEND_URL (comma-separated). */
function buildCorsOriginAllowlist() {
  const fromEnv = (process.env.FRONTEND_URL || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const viteDefaults = ["5173", "5174", "5175", "5176", "5177"].map(
    (p) => `http://localhost:${p}`
  );

  return [...new Set([...fromEnv, ...viteDefaults])];
}

const corsAllowlist = buildCorsOriginAllowlist();

app.use(
  cors({
    credentials: true,
    origin(origin, cb) {
      /* Mobile apps / curl often omit Origin */
      if (!origin) return cb(null, true);
      if (corsAllowlist.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
  })
);
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "epms-session-secret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: getMongoUri(),
    }),
    cookie: { maxAge: 1000 * 60 * 60 * 8 },
  })
);

const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
};

app.get("/", (_req, res) => {
  res.send("EPMS backend is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/departments", requireAuth, departmentRoutes);
app.use("/api/employees", requireAuth, employeeRoutes);
app.use("/api/salaries", requireAuth, salaryRoutes);

app.post("/api/seed-departments", requireAuth, async (_req, res) => {
  const seed = [
    { departmentCode: "CW", departmentName: "Carwash", grossSalary: 300000, totalDeduction: 20000 },
    { departmentCode: "ST", departmentName: "Stock", grossSalary: 200000, totalDeduction: 5000 },
    { departmentCode: "MC", departmentName: "Mechanic", grossSalary: 450000, totalDeduction: 40000 },
    { departmentCode: "ADMS", departmentName: "Administration Staff", grossSalary: 600000, totalDeduction: 70000 },
  ];

  for (const dept of seed) {
    await Department.updateOne({ departmentCode: dept.departmentCode }, dept, { upsert: true });
  }

  res.json({ message: "Departments seeded successfully." });
});

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Server failed to start:", err.message);
  process.exit(1);
});
