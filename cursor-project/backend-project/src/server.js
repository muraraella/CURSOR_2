require("dotenv").config();
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const connectMongo = require("connect-mongo");
const MongoStore = connectMongo.default || connectMongo;
const connectDB = require("./config/db");
const requireAuth = require("./middleware/auth");
const authRoutes = require("./routes/authRoutes");
const sparePartRoutes = require("./routes/sparePartRoutes");
const stockInRoutes = require("./routes/stockInRoutes");
const stockOutRoutes = require("./routes/stockOutRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "unsafe-secret-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, secure: false, maxAge: 1000 * 60 * 60 * 8 },
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/spare-parts", requireAuth, sparePartRoutes);
app.use("/api/stock-in", requireAuth, stockInRoutes);
app.use("/api/stock-out", requireAuth, stockOutRoutes);
app.use("/api/reports", requireAuth, reportRoutes);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

start();
