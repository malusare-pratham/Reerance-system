import express from "express";
import {
  applyJob,
  getApplications,
} from "../controllers/applicationController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("candidate"), applyJob);
router.get("/", protect, authorizeRoles("candidate"), getApplications);

export default router;
