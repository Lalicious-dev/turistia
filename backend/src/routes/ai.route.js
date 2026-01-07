import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { chatAI } from "../controllers/ai.controller.js";

const router = express.Router();

// proteger todo
router.use(protectRoute);

// POST /api/ai/chat
router.post("/chat", chatAI);

export default router;
