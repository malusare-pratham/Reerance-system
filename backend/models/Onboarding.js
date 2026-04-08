import mongoose from "mongoose";

const checklistSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    done: { type: Boolean, default: false },
    doneAt: Date,
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    url: { type: String, required: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const onboardingSchema = new mongoose.Schema(
  {
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate", required: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    status: { type: String, enum: ["pending", "in_progress", "completed"], default: "pending" },
    checklist: [checklistSchema],
    documents: [documentSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Onboarding", onboardingSchema);
