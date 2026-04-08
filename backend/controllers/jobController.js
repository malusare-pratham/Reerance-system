import Job from "../models/Job.js";

export const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      description,
      location,
      department,
      experience,
      openings,
      keySkills,
      salary,
      industryType,
      employmentType,
      roleCategory,
      educationUG,
      educationPG,
    } = req.body;

    const job = await Job.create({
      title,
      company,
      description,
      location,
      department,
      industryType,
      employmentType,
      roleCategory,
      educationUG,
      educationPG,
      salary,
      experience,
      openings,
      keySkills: Array.isArray(keySkills) ? keySkills : [],
      postedBy: req.user.id,
    });

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: "Failed to create job" });
  }
};

export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate("postedBy", "name email");
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
};

export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("postedBy", "name email");
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch job" });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: "Failed to update job" });
  }
};

export const closeJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, { status: "closed" }, { new: true });
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: "Failed to close job" });
  }
};
