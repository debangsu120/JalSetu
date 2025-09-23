import { Router } from "express";
import { 
  handleAssistantQuery, 
  getChatHistory, 
  getChatSession, 
  deleteChatSession 
} from "../controllers/assistantController.js";
import { authenticateToken, optionalAuth } from "../middleware/auth.js";

const router = Router();

// Public route - works with or without authentication
router.post("/query", optionalAuth, handleAssistantQuery);

// Protected routes - require authentication
router.get("/chats", authenticateToken, getChatHistory);
router.get("/chats/:sessionId", authenticateToken, getChatSession);
router.delete("/chats/:sessionId", authenticateToken, deleteChatSession);

// Health check
router.get("/health", (req, res) => res.json({ 
  ok: true, 
  message: "Assistant service healthy",
  timestamp: new Date().toISOString()
}));

export default router;
