// lib/db.js
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("❌ Please define the MONGODB_URI in .env.local");
}

let isConnected = false; // prevent multiple connections

export default async function connectDB() {
  if (isConnected) {
    // Already connected, no need to reconnect
    console.log("🟡 Using existing MongoDB connection");
    return;
  }

  try {
    const db = await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    isConnected = db.connections[0].readyState === 1;
    console.log("✅ MongoDB Connected to:", db.connection.name);
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    throw error;
  }
}
