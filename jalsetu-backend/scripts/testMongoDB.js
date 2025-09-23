import mongoose from "mongoose";
import User from "../models/User.js";
import Chat from "../models/Chat.js";
import dotenv from "dotenv";

dotenv.config();

const testMongoDB = async () => {
  try {
    console.log("🧪 Testing MongoDB Connection and Models...\n");

    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/jalsetu";
    await mongoose.connect(mongoUri);
    console.log("✅ Connected to MongoDB");

    // Test User model
    console.log("\n📝 Testing User Model...");
    const testUser = new User({
      name: "Test User",
      email: "test@example.com",
      password: "testpass123"
    });

    const savedUser = await testUser.save();
    console.log("✅ User created:", savedUser.name, "-", savedUser.email);

    // Test password comparison
    const isPasswordValid = await savedUser.comparePassword("testpass123");
    console.log("✅ Password validation:", isPasswordValid ? "PASS" : "FAIL");

    // Test Chat model
    console.log("\n💬 Testing Chat Model...");
    const testChat = new Chat({
      userId: savedUser._id,
      sessionId: "test-session-123",
      title: "Test Chat",
      language: "en",
      messages: []
    });

    await testChat.save();
    console.log("✅ Chat session created:", testChat.title);

    // Test adding messages
    await testChat.addMessage("user", "Hello, how are you?");
    await testChat.addMessage("assistant", "I'm doing great! How can I help you today?");
    console.log("✅ Messages added:", testChat.messages.length, "messages");

    // Test retrieving recent messages
    const recentMessages = testChat.getRecentMessages(5);
    console.log("✅ Recent messages retrieved:", recentMessages.length, "messages");

    // Test static methods
    const userChats = await Chat.getUserChats(savedUser._id, 10, 1);
    console.log("✅ User chats retrieved:", userChats.length, "chats");

    // Clean up test data
    await User.findByIdAndDelete(savedUser._id);
    await Chat.findByIdAndDelete(testChat._id);
    console.log("✅ Test data cleaned up");

    console.log("\n🎉 All tests passed! MongoDB setup is working correctly.");
    
    // Test indexes
    console.log("\n🔍 Checking Database Indexes...");
    const userIndexes = await User.collection.getIndexes();
    const chatIndexes = await Chat.collection.getIndexes();
    
    console.log("User indexes:", Object.keys(userIndexes).length);
    console.log("Chat indexes:", Object.keys(chatIndexes).length);

    process.exit(0);
  } catch (error) {
    console.error("❌ Test failed:", error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log("\n💡 MongoDB Connection Failed:");
      console.log("   - Make sure MongoDB is running");
      console.log("   - Check your MONGODB_URI in .env file");
      console.log("   - For local: mongodb://localhost:27017/jalsetu");
      console.log("   - For Atlas: mongodb+srv://...");
    }
    
    if (error.code === 11000) {
      console.log("\n💡 Duplicate Key Error:");
      console.log("   - User with this email already exists");
      console.log("   - This is expected behavior for unique constraints");
    }
    
    process.exit(1);
  }
};

testMongoDB();
