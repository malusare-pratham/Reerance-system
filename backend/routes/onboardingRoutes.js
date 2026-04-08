import express from "express";
import {
  createOnboarding,
  listOnboarding,
  updateChecklist,
  addDocument,
} from "../controllers/onboardingController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), createOnboarding);
router.get("/", protect, authorizeRoles("admin"), listOnboarding);
router.put("/:id", protect, authorizeRoles("admin"), updateChecklist);
router.post("/:id/documents", protect, authorizeRoles("admin"), addDocument);

export default router;
