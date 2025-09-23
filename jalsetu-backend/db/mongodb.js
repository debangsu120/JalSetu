import mongoose from "mongoose";

const connectMongoDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/jalsetu";
    
    // Connection options
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
    };

    await mongoose.connect(mongoUri, options);
    console.log("✅ MongoDB Connected successfully");
    
    // Set up connection event listeners
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });
    
    return true;
  } catch (error) {
    console.warn("⚠️  MongoDB connection failed. Auth features disabled.");
    console.warn("Details:", error.message);
    
    // Check for specific error types
    if (error.message.includes('authentication failed')) {
      console.warn("💡 Fix: Check your MongoDB username/password in .env file");
      console.warn("💡 Or use: MONGODB_URI=mongodb://localhost:27017/jalsetu for local MongoDB without auth");
    } else if (error.message.includes('ECONNREFUSED')) {
      console.warn("💡 Fix: Make sure MongoDB is running on your system");
      console.warn("💡 Install MongoDB: https://www.mongodb.com/try/download/community");
    }
    
    return false;
  }
};

export default connectMongoDB;
