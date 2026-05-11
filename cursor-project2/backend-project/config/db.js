const mongoose = require("mongoose");
const getMongoUri = require("./mongoUri");

const connectDB = async () => {
  try {
    const uri = getMongoUri();
    if (!process.env.MONGODB_URI?.trim() && !process.env.MONGO_URI?.trim()) {
      console.warn("[EPMS] MONGODB_URI not set — using default local URI:", uri);
    }
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
