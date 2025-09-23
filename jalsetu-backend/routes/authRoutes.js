import { Router } from "express";
import { 
  signup, 
  login, 
  getProfile, 
  updateProfile, 
  changePassword 
} from "../controllers/authController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected routes
router.get("/profile", authenticateToken, getProfile);
router.put("/profile", authenticateToken, updateProfile);
router.put("/password", authenticateToken, changePassword);

export default router;
