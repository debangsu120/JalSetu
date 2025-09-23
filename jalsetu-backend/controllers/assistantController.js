import { generateResponse } from "../services/groqService.js";
import { ingresQuery } from "../db/ingres.js";
import Chat from "../models/Chat.js";
import { v4 as uuidv4 } from 'uuid';

export const handleAssistantQuery = async (req, res, next) => {
  try {
    const { query, sessionId, language = 'en' } = req.body || {};
    
    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return res.status(400).json({ 
        error: "Invalid query",
        message: "Query is required and cannot be empty"
      });
    }

    // Generate sessionId if not provided
    const currentSessionId = sessionId || uuidv4();
    
    // Get user info from auth middleware (if authenticated)
    const userId = req.user?.userId || null;
    const isAuthenticated = !!userId;

    let recentHistory = [];
    let chat = null;

    try {
      if (isAuthenticated) {
        // Find or create chat session for authenticated user
        chat = await Chat.findOrCreateSession(userId, currentSessionId, language);
        
        // Add user message to chat history
        await chat.addMessage('user', query.trim());
        
        // Get recent messages for context (last 8 messages)
        recentHistory = chat.getRecentMessages(8);
      }
    } catch (chatError) {
      console.warn('Chat history error:', chatError.message);
      // Continue without chat history if there's an error
    }
    
    // Format context for AI
    const contextMessages = recentHistory.map(msg => ({
      role: msg.role,
      content: msg.message || msg.content // Handle both field names
    }));

    // Prepare the query with language preference and context
    const languagePrompt = getLanguagePrompt(language);
    
    // Limit context to last 4 messages for faster processing
    const limitedContext = contextMessages.slice(-4);
    const contextualQuery = limitedContext.length > 1 
      ? `${languagePrompt}\n\nRecent context:\n${limitedContext.slice(0, -1).map(m => `${m.role}: ${m.content}`).join('\n')}\n\nCurrent: ${query}`
      : `${languagePrompt}\n\nQ: ${query}`;

    // Run AI call and database query in parallel for speed
    const [ai, gw] = await Promise.all([
      generateResponse(contextualQuery, { systemPrompt: languagePrompt }),
      ingresQuery("SELECT state, district, level_m, updated_at FROM groundwater FETCH FIRST 5 ROWS ONLY").catch(() => ({ rows: [] }))
    ]);

    // Add AI response to chat history (only if authenticated)
    if (isAuthenticated && chat) {
      try {
        await chat.addMessage('assistant', ai.text);
      } catch (err) {
        console.warn('Failed to save AI response to history:', err.message);
      }
    }

    return res.json({
      success: true,
      sessionId: currentSessionId,
      answer: ai,
      related: gw.rows || [],
      language,
      authenticated: isAuthenticated,
      chatHistoryEnabled: isAuthenticated
    });

  } catch (err) {
    next(err);
  }
};

// Get user's chat history
export const getChatHistory = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { page = 1, limit = 20 } = req.query;

    const chats = await Chat.getUserChats(userId, parseInt(limit), parseInt(page));

    res.json({
      success: true,
      chats,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: chats.length
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get specific chat session
export const getChatSession = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { sessionId } = req.params;

    const chat = await Chat.findOne({ userId, sessionId, isActive: true });
    
    if (!chat) {
      return res.status(404).json({
        error: "Chat not found",
        message: "Chat session not found or you don't have access to it"
      });
    }

    res.json({
      success: true,
      chat: {
        sessionId: chat.sessionId,
        title: chat.title,
        language: chat.language,
        messages: chat.messages,
        messageCount: chat.messageCount,
        createdAt: chat.createdAt,
        updatedAt: chat.updatedAt
      }
    });
  } catch (error) {
    next(error);
  }
};

// Delete chat session
export const deleteChatSession = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { sessionId } = req.params;

    const chat = await Chat.findOne({ userId, sessionId });
    
    if (!chat) {
      return res.status(404).json({
        error: "Chat not found",
        message: "Chat session not found or you don't have access to it"
      });
    }

    // Soft delete by setting isActive to false
    chat.isActive = false;
    await chat.save();

    res.json({
      success: true,
      message: "Chat session deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

// Helper function to get language-specific prompts
const getLanguagePrompt = (language) => {
  const prompts = {
    en: "You are JalSetu AI, a groundwater intelligence assistant. Respond in English.",
    hi: "आप जलसेतु AI हैं, एक भूजल बुद्धिमत्ता सहायक। हिंदी में उत्तर दें।",
    as: "আপুনি জলসেতু AI, এজন ভূগৰ্ভস্থ জল বুদ্ধিমত্তা সহায়ক। অসমীয়াত উত্তৰ দিয়ক।"
  };
  return prompts[language] || prompts.en;
};


