import express from "express";
import { createJob, getJobs, updateJob, closeJob, getJobById } from "../controllers/jobController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), createJob);
router.get("/", getJobs);
router.get("/:id", getJobById);
router.put("/:id", protect, authorizeRoles("admin"), updateJob);
router.put("/:id/close", protect, authorizeRoles("admin"), closeJob);

export default router;
