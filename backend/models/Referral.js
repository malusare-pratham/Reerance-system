import mongoose from "mongoose";

const referralSchema = new mongoose.Schema(
  {
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate" },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    referrer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["submitted", "in_review", "rejected", "hired"],
      default: "submitted",
    },
    referralCode: { type: String, unique: true },
  },
  { timestamps: true }
);

export default mongoose.model("Referral", referralSchema);
