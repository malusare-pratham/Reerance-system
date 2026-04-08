import express from "express";
import {
  scheduleInterview,
  listInterviews,
  submitFeedback,
} from "../controllers/interviewController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), scheduleInterview);
router.get("/", protect, authorizeRoles("admin", "interviewer"), listInterviews);
router.put("/:id/feedback", protect, authorizeRoles("interviewer", "admin"), submitFeedback);

export default router;
