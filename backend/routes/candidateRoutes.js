import express from "express";
import {
  createCandidate,
  listCandidates,
  getCandidate,
  updateCandidate,
  updateStage,
} from "../controllers/candidateController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin", "employee"), createCandidate);
router.get("/", protect, authorizeRoles("admin", "interviewer"), listCandidates);
router.get("/:id", protect, authorizeRoles("admin", "interviewer"), getCandidate);
router.put("/:id", protect, authorizeRoles("admin"), updateCandidate);
router.put("/:id/stage", protect, authorizeRoles("admin", "interviewer"), updateStage);

export default router;
