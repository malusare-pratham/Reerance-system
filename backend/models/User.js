import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    mobile: String,
    workStatus: {
      type: String,
      enum: ["experienced", "fresher"],
      default: "fresher",
    },
    role: {
      type: String,
      enum: ["admin", "employee", "interviewer", "candidate"],
      default: "candidate",
    },
    department: String,
    designation: String,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
