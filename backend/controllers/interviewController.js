import Interview from "../models/Interview.js";
import Candidate from "../models/Candidate.js";

export const scheduleInterview = async (req, res) => {
  try {
    const { candidate, job, interviewer, type, scheduledAt, mode } = req.body;
    if (!candidate || !job || !interviewer || !type || !scheduledAt) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const interview = await Interview.create({
      candidate,
      job,
      interviewer,
      type,
      scheduledAt,
      mode,
    });

    res.json(interview);
  } catch (error) {
    res.status(500).json({ message: "Failed to schedule interview" });
  }
};

export const listInterviews = async (req, res) => {
  try {
    const filter = req.user.role === "interviewer" ? { interviewer: req.user._id } : {};
    const interviews = await Interview.find(filter)
      .populate("candidate", "name email currentStage")
      .populate("job", "title department")
      .populate("interviewer", "name email");
    res.json(interviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch interviews" });
  }
};

export const submitFeedback = async (req, res) => {
  try {
    const { rating, feedback, decision } = req.body;
    const interview = await Interview.findById(req.params.id);
    if (!interview) return res.status(404).json({ message: "Interview not found" });

    interview.rating = rating;
    interview.feedback = feedback;
    interview.decision = decision || interview.decision;
    interview.status = "completed";
    await interview.save();

    const candidate = await Candidate.findById(interview.candidate);
    if (candidate && decision) {
      if (interview.type === "technical") {
        candidate.currentStage = decision === "pass" ? "hr" : "rejected";
      } else {
        candidate.currentStage = decision === "pass" ? "selected" : "rejected";
      }
      candidate.stageHistory.push({
        stage: candidate.currentStage,
        notes: `${interview.type} round decision`,
        changedBy: req.user._id,
      });
      await candidate.save();
    }

    res.json(interview);
  } catch (error) {
    res.status(500).json({ message: "Failed to submit feedback" });
  }
};
