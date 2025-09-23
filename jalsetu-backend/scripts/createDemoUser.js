import mongoose from "mongoose";
import User from "../models/User.js";
import dotenv from "dotenv";

dotenv.config();

const createDemoUser = async () => {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/jalsetu";
    await mongoose.connect(mongoUri);
    console.log("✅ Connected to MongoDB");

    // Check if demo user already exists
    const existingUser = await User.findOne({ email: "demo@jalsetu.com" });
    if (existingUser) {
      console.log("ℹ️  Demo user already exists!");
      console.log("📧 Email: demo@jalsetu.com");
      console.log("🔑 Password: demo123");
      process.exit(0);
    }

    // Create demo user (password will be hashed by pre-save middleware)
    const demoUser = new User({
      name: "Demo User",
      email: "demo@jalsetu.com",
      password: "demo123"
    });

    await demoUser.save();
    
    console.log("🎉 Demo user created successfully!");
    console.log("📧 Email: demo@jalsetu.com");
    console.log("🔑 Password: demo123");
    console.log("🆔 User ID:", demoUser._id);
    
    // Create a sample chat for the demo user
    const Chat = (await import("../models/Chat.js")).default;
    const { v4: uuidv4 } = await import('uuid');
    
    const sampleChat = new Chat({
      userId: demoUser._id,
      sessionId: uuidv4(),
      title: "Welcome to JalSetu AI",
      language: "en",
      messages: [
        {
          role: "assistant",
          message: "Welcome to JalSetu AI! I'm your groundwater intelligence assistant. How can I help you today?",
          timestamp: new Date()
        },
        {
          role: "user", 
          message: "What is groundwater?",
          timestamp: new Date()
        },
        {
          role: "assistant",
          message: "Groundwater is water that exists underground in the cracks and spaces in soil, sand and rock. It is stored in and moves slowly through geologic formations of soil, sand and rocks called aquifers. Groundwater supplies drinking water for 51% of the total U.S. population and 99% of the rural population.",
          timestamp: new Date()
        }
      ]
    });
    
    await sampleChat.save();
    console.log("💬 Sample chat created for demo user");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating demo user:", error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log("💡 Make sure MongoDB is running:");
      console.log("   - Local: Start MongoDB service");
      console.log("   - Atlas: Check your connection string");
    }
    
    process.exit(1);
  }
};

createDemoUser();
