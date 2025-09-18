import mongoose from "mongoose";

const connectMongoDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/jalsetu";
    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.warn("⚠️  MongoDB connection failed. Auth features disabled. Details:", error.message);
  }
};

export default connectMongoDB;
