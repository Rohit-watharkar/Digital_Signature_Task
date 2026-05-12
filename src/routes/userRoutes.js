import express from "express";

import { getProfile, adminOnlyData } from "../controllers/userController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile", protect, getProfile);

router.get("/admin", protect, authorizeRoles("ADMIN"), adminOnlyData);

export default router;
