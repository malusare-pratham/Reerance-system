import express from "express";
import {
  createTest,
  addQuestion,
  listTests,
  getTestDetails,
  startTest,
  submitTest,
} from "../controllers/testController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), createTest);
router.post("/questions", protect, authorizeRoles("admin"), addQuestion);
router.get("/", protect, listTests);
router.get("/:id", protect, getTestDetails);
router.post("/start", protect, authorizeRoles("admin", "interviewer", "employee", "candidate"), startTest);
router.post("/submit", protect, authorizeRoles("admin", "interviewer", "employee", "candidate"), submitTest);

export default router;
