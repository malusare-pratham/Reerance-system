import express from "express";
import { submitReferral, listReferrals } from "../controllers/referralController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("employee", "admin"), submitReferral);
router.get("/", protect, authorizeRoles("employee", "admin"), listReferrals);

export default router;
