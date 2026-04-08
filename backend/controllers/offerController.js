import Offer from "../models/Offer.js";
import Candidate from "../models/Candidate.js";

export const createOffer = async (req, res) => {
  try {
    const { candidate, job, salary, joiningDate, notes } = req.body;
    if (!candidate || !job || !salary || !joiningDate) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const offer = await Offer.create({
      candidate,
      job,
      salary,
      joiningDate,
      notes,
      issuedBy: req.user._id,
      status: "sent",
    });

    const cand = await Candidate.findById(candidate);
    if (cand) {
      cand.currentStage = "offer";
      cand.stageHistory.push({
        stage: "offer",
        notes: "Offer sent",
        changedBy: req.user._id,
      });
      await cand.save();
    }

    res.json(offer);
  } catch (error) {
    res.status(500).json({ message: "Failed to create offer" });
  }
};

export const listOffers = async (req, res) => {
  try {
    const offers = await Offer.find()
      .populate("candidate", "name email")
      .populate("job", "title department")
      .populate("issuedBy", "name email");
    res.json(offers);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch offers" });
  }
};

export const updateOfferStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const offer = await Offer.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!offer) return res.status(404).json({ message: "Offer not found" });
    res.json(offer);
  } catch (error) {
    res.status(500).json({ message: "Failed to update offer" });
  }
};
