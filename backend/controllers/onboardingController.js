import Onboarding from "../models/Onboarding.js";
import Candidate from "../models/Candidate.js";

export const createOnboarding = async (req, res) => {
  try {
    const { candidate, job, checklist } = req.body;
    if (!candidate || !job) {
      return res.status(400).json({ message: "Candidate and job are required" });
    }

    const onboarding = await Onboarding.create({
      candidate,
      job,
      checklist: checklist || [],
      status: "in_progress",
    });

    const cand = await Candidate.findById(candidate);
    if (cand) {
      cand.currentStage = "onboarding";
      cand.stageHistory.push({
        stage: "onboarding",
        notes: "Onboarding started",
        changedBy: req.user._id,
      });
      await cand.save();
    }

    res.json(onboarding);
  } catch (error) {
    res.status(500).json({ message: "Failed to create onboarding" });
  }
};

export const listOnboarding = async (req, res) => {
  try {
    const items = await Onboarding.find()
      .populate("candidate", "name email")
      .populate("job", "title department");
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch onboarding data" });
  }
};

export const updateChecklist = async (req, res) => {
  try {
    const { checklist, status } = req.body;
    const onboarding = await Onboarding.findById(req.params.id);
    if (!onboarding) return res.status(404).json({ message: "Onboarding not found" });

    if (Array.isArray(checklist)) onboarding.checklist = checklist;
    if (status) onboarding.status = status;
    await onboarding.save();
    res.json(onboarding);
  } catch (error) {
    res.status(500).json({ message: "Failed to update onboarding" });
  }
};

export const addDocument = async (req, res) => {
  try {
    const { name, url } = req.body;
    const onboarding = await Onboarding.findById(req.params.id);
    if (!onboarding) return res.status(404).json({ message: "Onboarding not found" });

    onboarding.documents.push({ name, url });
    await onboarding.save();
    res.json(onboarding);
  } catch (error) {
    res.status(500).json({ message: "Failed to add document" });
  }
};
