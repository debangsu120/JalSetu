# 🗄️ MongoDB Setup for JalSetu AI

## 🎯 Overview
JalSetu AI now uses MongoDB for:
- **User Authentication** - Secure login/signup with JWT
- **Chat History** - Persistent conversation storage per user
- **Session Management** - User-specific chat sessions with timestamps

## 🚀 Quick Setup

### Option 1: Local MongoDB (Recommended for Development)

1. **Install MongoDB Community Server**
   ```bash
   # Download and install from:
   # https://www.mongodb.com/try/download/community
   
   # Start MongoDB service (Windows)
   net start MongoDB
   
   # Start MongoDB service (macOS/Linux)
   brew services start mongodb-community
   # or
   sudo systemctl start mongod
   ```
   MONGODB_URI=mongodb://localhost:27017/jalsetu
   ```

### Option 3: Docker (If you have Docker installed)
```bash
docker run --name mongodb -d -p 27017:27017 mongo:latest
```
Then use: `MONGODB_URI=mongodb://localhost:27017/jalsetu`

## Environment Variables
Create a `.env` file in your backend directory with:
```
# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string_here

# Other existing variables...
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
NODE_ENV=development
```

## Testing the Connection
Run this command in your backend directory:
```bash
node -e "
const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI)
  .then(() => { console.log('✅ MongoDB connected!'); process.exit(0); })
  .catch(err => { console.error('❌ Connection failed:', err.message); process.exit(1); });
"
```

## Features Enabled with MongoDB
- ✅ Chat history persistence
- ✅ Context-aware conversations
- ✅ Multi-session support
- ✅ Language preference storage
- ✅ User-specific chat sessions (if authenticated)

## Fallback Behavior
If MongoDB is not available, the application will:
- Continue to work without chat history
- Show a warning message
- Provide basic AI responses without context
