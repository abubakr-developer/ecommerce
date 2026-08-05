import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    return true;
  }

  try {
    const uri = process.env.MONGO_URI || "mongodb+srv://abubakrdeveloper00_db_user:LCvnLEQtpkEkAItn@cluster0.zhuh9ri.mongodb.net/?appName=Cluster0";
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
    return true;
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    throw err;
  }
};

export default connectDB;