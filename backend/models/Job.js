import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: String,
    description: String,
    location: String,
    department: String,
    industryType: String,
    employmentType: String,
    roleCategory: String,
    educationUG: String,
    educationPG: String,
    salary: String,
    experience: String,
    keySkills: [{ type: String }],
    openings: { type: Number, default: 1 },
    status: { type: String, enum: ["open", "closed"], default: "open" },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
