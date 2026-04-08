import Candidate from "../models/Candidate.js";
import Referral from "../models/Referral.js";
import Interview from "../models/Interview.js";
import Offer from "../models/Offer.js";
import Job from "../models/Job.js";

export const adminStats = async (req, res) => {
  try {
    const [candidates, referrals, interviews, offers, jobs] = await Promise.all([
      Candidate.countDocuments(),
      Referral.countDocuments(),
      Interview.countDocuments(),
      Offer.countDocuments(),
      Job.countDocuments(),
    ]);

    res.json({ candidates, referrals, interviews, offers, jobs });
  } catch (error) {
    res.status(500).json({ message: "Failed to load admin stats" });
  }
};

export const employeeDashboard = async (req, res) => {
  try {
    const referrals = await Referral.find({ referrer: req.user._id })
      .populate("candidate", "name email currentStage")
      .populate("job", "title department");
    res.json({ referrals });
  } catch (error) {
    res.status(500).json({ message: "Failed to load employee dashboard" });
  }
};

export const interviewerDashboard = async (req, res) => {
  try {
    const interviews = await Interview.find({ interviewer: req.user._id })
      .populate("candidate", "name email currentStage")
      .populate("job", "title department");
    res.json({ interviews });
  } catch (error) {
    res.status(500).json({ message: "Failed to load interviewer dashboard" });
  }
};
