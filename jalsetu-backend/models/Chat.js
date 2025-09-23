import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  role: { 
    type: String, 
    enum: ['user', 'assistant'], 
    required: [true, 'Message role is required']
  },
  message: { 
    type: String, 
    required: [true, 'Message content is required'],
    trim: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
}, { _id: true }); // Enable _id for individual messages

const chatSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true
  },
  sessionId: { 
    type: String, 
    required: [true, 'Session ID is required'],
    index: true
  },
  title: {
    type: String,
    default: 'New Chat',
    trim: true,
    maxlength: [100, 'Chat title cannot exceed 100 characters']
  },
  messages: [messageSchema],
  language: {
    type: String,
    default: 'en',
    enum: ['en', 'hi', 'as']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { 
  timestamps: true 
});

// Compound indexes for efficient queries
chatSchema.index({ userId: 1, sessionId: 1 }, { unique: true });
chatSchema.index({ userId: 1, updatedAt: -1 });
chatSchema.index({ userId: 1, createdAt: -1 });

// Virtual for message count
chatSchema.virtual('messageCount').get(function() {
  return this.messages.length;
});

// Virtual for last message
chatSchema.virtual('lastMessage').get(function() {
  return this.messages.length > 0 ? this.messages[this.messages.length - 1] : null;
});

// Method to add a message
chatSchema.methods.addMessage = function(role, message) {
  if (!['user', 'assistant'].includes(role)) {
    throw new Error('Invalid message role. Must be "user" or "assistant"');
  }
  
  this.messages.push({ 
    role, 
    message: message.trim(), 
    timestamp: new Date() 
  });
  
  // Update chat title based on first user message
  if (role === 'user' && this.messages.length === 1) {
    this.title = message.length > 50 ? message.substring(0, 47) + '...' : message;
  }
  
  return this.save();
};

// Method to get recent messages
chatSchema.methods.getRecentMessages = function(limit = 10) {
  return this.messages.slice(-limit);
};

// Method to get messages by date range
chatSchema.methods.getMessagesByDateRange = function(startDate, endDate) {
  return this.messages.filter(msg => 
    msg.timestamp >= startDate && msg.timestamp <= endDate
  );
};

// Static method to get user's chat sessions
chatSchema.statics.getUserChats = function(userId, limit = 20, page = 1) {
  const skip = (page - 1) * limit;
  
  return this.find({ userId, isActive: true })
    .sort({ updatedAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate('userId', 'name email')
    .select('sessionId title messageCount lastMessage updatedAt createdAt');
};

// Static method to find or create chat session
chatSchema.statics.findOrCreateSession = async function(userId, sessionId, language = 'en') {
  try {
    let chat = await this.findOne({ userId, sessionId });
    
    if (!chat) {
      chat = new this({
        userId,
        sessionId,
        language,
        messages: []
      });
      await chat.save();
    }
    
    return chat;
  } catch (error) {
    throw error;
  }
};

// Pre-save middleware to update timestamps
chatSchema.pre('save', function(next) {
  if (this.isModified('messages')) {
    this.updatedAt = new Date();
  }
  next();
});

// Ensure virtuals are included in JSON
chatSchema.set('toJSON', { virtuals: true });
chatSchema.set('toObject', { virtuals: true });

const Chat = mongoose.model('Chat', chatSchema);

export default Chat;
