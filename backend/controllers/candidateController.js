import Candidate from "../models/Candidate.js";

export const createCandidate = async (req, res) => {
  try {
    const { name, email, phone, resumeUrl, job, source, referrer } = req.body;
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
      source,
      referrer,
      stageHistory: [{ stage: "applied", changedBy: req.user._id }],
    });

    res.json(candidate);
  } catch (error) {
    res.status(500).json({ message: "Failed to create candidate" });
  }
};

export const listCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find()
      .populate("job", "title department status")
      .populate("referrer", "name email role");
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch candidates" });
  }
};

export const getCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id)
      .populate("job", "title department status")
      .populate("referrer", "name email role")
      .populate("stageHistory.changedBy", "name role");
    if (!candidate) return res.status(404).json({ message: "Candidate not found" });
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch candidate" });
  }
};

export const updateCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!candidate) return res.status(404).json({ message: "Candidate not found" });
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ message: "Failed to update candidate" });
  }
};

export const updateStage = async (req, res) => {
  try {
    const { stage, notes } = req.body;
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) return res.status(404).json({ message: "Candidate not found" });

    candidate.currentStage = stage;
    candidate.stageHistory.push({
      stage,
      notes,
      changedBy: req.user._id,
    });
    await candidate.save();
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ message: "Failed to update stage" });
  }
};
