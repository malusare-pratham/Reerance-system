import express from "express";
import { createOffer, listOffers, updateOfferStatus } from "../controllers/offerController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), createOffer);
router.get("/", protect, authorizeRoles("admin"), listOffers);
router.put("/:id/status", protect, authorizeRoles("admin"), updateOfferStatus);

export default router;
