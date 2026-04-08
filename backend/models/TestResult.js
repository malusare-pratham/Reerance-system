import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    question: { type: mongoose.Schema.Types.ObjectId, ref: "Question" },
    selectedIndex: Number,
    isCorrect: Boolean,
    marks: { type: Number, default: 0 },
  },
  { _id: false }
);

const testResultSchema = new mongoose.Schema(
  {
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate" },
    test: { type: mongoose.Schema.Types.ObjectId, ref: "Test" },
    score: { type: Number, default: 0 },
    status: { type: String, enum: ["pass", "fail", "pending"], default: "pending" },
    startedAt: Date,
    submittedAt: Date,
    answers: [answerSchema],
  },
  { timestamps: true }
);

export default mongoose.model("TestResult", testResultSchema);
