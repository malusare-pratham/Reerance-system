import express from "express";
import {
  adminStats,
  employeeDashboard,
  interviewerDashboard,
} from "../controllers/dashboardController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/admin", protect, authorizeRoles("admin"), adminStats);
router.get("/employee", protect, authorizeRoles("employee"), employeeDashboard);
router.get("/interviewer", protect, authorizeRoles("interviewer"), interviewerDashboard);

export default router;
