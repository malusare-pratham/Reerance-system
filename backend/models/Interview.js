import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema(
  {
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate", required: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    interviewer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["technical", "hr"], required: true },
    scheduledAt: { type: Date, required: true },
    mode: { type: String, enum: ["online", "offline", "phone"], default: "online" },
    rating: { type: Number, min: 1, max: 5 },
    feedback: String,
    decision: { type: String, enum: ["pass", "fail", "pending"], default: "pending" },
    status: { type: String, enum: ["scheduled", "completed", "cancelled"], default: "scheduled" },
  },
  { timestamps: true }
);

export default mongoose.model("Interview", interviewSchema);
