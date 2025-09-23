import Chat from '../models/Chat.js';
import { v4 as uuidv4 } from 'uuid';

class ChatService {
  // Get or create chat session
  static async getOrCreateChat(sessionId, userId = null, language = 'en') {
    try {
      let chat = await Chat.findOne({ sessionId });
      
      if (!chat) {
        chat = new Chat({
          sessionId,
          userId,
          history: [],
          language
        });
        await chat.save();
        console.log(`📝 Created new chat session: ${sessionId}`);
      }
      
      return chat;
    } catch (error) {
      console.error('Error getting/creating chat:', error);
      throw error;
    }
  }

  // Add message to chat history
  static async addMessage(sessionId, role, content, userId = null) {
    try {
      const chat = await this.getOrCreateChat(sessionId, userId);
      await chat.addMessage(role, content);
      console.log(`💬 Added ${role} message to session: ${sessionId}`);
      return chat;
    } catch (error) {
      console.error('Error adding message:', error);
      throw error;
    }
  }

  // Get recent chat history
  static async getRecentHistory(sessionId, limit = 10) {
    try {
      const chat = await Chat.findOne({ sessionId });
      if (!chat) {
        return [];
      }
      return chat.getRecentMessages(limit);
    } catch (error) {
      console.error('Error getting recent history:', error);
      return [];
    }
  }

  // Get full chat history
  static async getChatHistory(sessionId) {
    try {
      const chat = await Chat.findOne({ sessionId });
      return chat ? chat.history : [];
    } catch (error) {
      console.error('Error getting chat history:', error);
      return [];
    }
  }

  // Delete chat session
  static async deleteChat(sessionId) {
    try {
      await Chat.deleteOne({ sessionId });
      console.log(`🗑️  Deleted chat session: ${sessionId}`);
      return true;
    } catch (error) {
      console.error('Error deleting chat:', error);
      return false;
    }
  }

  // Generate new session ID
  static generateSessionId() {
    return uuidv4();
  }

  // Get user's chat sessions
  static async getUserChats(userId, limit = 20) {
    try {
      const chats = await Chat.find({ userId })
        .sort({ updatedAt: -1 })
        .limit(limit)
        .select('sessionId updatedAt history');
      
      return chats.map(chat => ({
        sessionId: chat.sessionId,
        lastMessage: chat.history[chat.history.length - 1]?.content || '',
        lastActivity: chat.updatedAt,
        messageCount: chat.history.length
      }));
    } catch (error) {
      console.error('Error getting user chats:', error);
      return [];
    }
  }
}

export default ChatService;
