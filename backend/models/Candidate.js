import mongoose from "mongoose";

const stageHistorySchema = new mongoose.Schema(
  {
    stage: {
      type: String,
      enum: [
        "applied",
        "aptitude",
        "technical",
        "hr",
        "selected",
        "rejected",
        "offer",
        "onboarding",
      ],
      required: true,
    },
    status: { type: String, default: "moved" },
    notes: String,
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const candidateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    resumeUrl: String,
    source: {
      type: String,
      enum: ["referral", "career", "linkedin", "walkin", "other"],
      default: "other",
    },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    referrer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    currentStage: {
      type: String,
      enum: [
        "applied",
        "aptitude",
        "technical",
        "hr",
        "selected",
        "rejected",
        "offer",
        "onboarding",
      ],
      default: "applied",
    },
    stageHistory: [stageHistorySchema],
  },
  { timestamps: true }
);

candidateSchema.index({ email: 1, job: 1 }, { unique: true });

export default mongoose.model("Candidate", candidateSchema);
