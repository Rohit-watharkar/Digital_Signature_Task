import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadDocument,
  verifyDocumentIntegrity,
  tamperDocument,
  signDocument,
} from "../controllers/documentController.js";

const router = express.Router();

router.post("/upload", protect, upload.single("document"), uploadDocument);

router.get("/verify/:id", protect, verifyDocumentIntegrity);

router.get("/tamper/:id", protect, tamperDocument);

router.post("/sign/:id", protect, signDocument);

export default router;
