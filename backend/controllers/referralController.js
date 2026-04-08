import Candidate from "../models/Candidate.js";
import Referral from "../models/Referral.js";

const createReferralCode = () => {
  return `REF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
};

export const submitReferral = async (req, res) => {
  try {
    const { name, email, phone, resumeUrl, job } = req.body;
    if (!name || !email || !job) {
      return res.status(400).json({ message: "Name, email, and job are required" });
    }

    const existing = await Candidate.findOne({ email, job });
    if (existing) {
      return res.status(400).json({ message: "Candidate already exists for this job" });
    }

    const candidate = await Candidate.create({
      name,
      email,
      phone,
      resumeUrl,
      job,
      source: "referral",
      referrer: req.user._id,
      stageHistory: [{ stage: "applied", changedBy: req.user._id }],
    });

    const referral = await Referral.create({
      candidate: candidate._id,
      job,
      referrer: req.user._id,
      referralCode: createReferralCode(),
    });

    res.json({ candidate, referral });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit referral" });
  }
};

export const listReferrals = async (req, res) => {
  try {
    const filter = req.user.role === "employee" ? { referrer: req.user._id } : {};
    const referrals = await Referral.find(filter)
      .populate("candidate", "name email currentStage")
      .populate("job", "title department")
      .populate("referrer", "name email");
    res.json(referrals);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch referrals" });
  }
};
