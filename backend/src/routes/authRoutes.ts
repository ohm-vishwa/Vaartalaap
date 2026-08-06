import { Router } from "express";
import { protectRoute } from "../middleware/auth";
import { authCallback, getMe } from "../controllers/authController";

const router = Router();

// /api/auth/me
router.get("/me", protectRoute, getMe);

// /api/auth/callback
router.get("/callback", authCallback);

export default router;
