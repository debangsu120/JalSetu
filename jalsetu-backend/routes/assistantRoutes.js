import { Router } from "express";
import { handleAssistantQuery } from "../controllers/assistantController.js";

const router = Router();

router.post("/query", handleAssistantQuery);
router.get("/health", (req, res) => res.json({ ok: true, message: "Assistant route healthy" }));

export default router;
