import Application from "../models/Application.js";

export const applyJob = async (req, res) => {
  const { jobId } = req.body;

  const alreadyApplied = await Application.findOne({
    user: req.user.id,
    job: jobId,
  });

  if (alreadyApplied) {
    return res.status(400).json({ message: "Already applied" });
  }

  const application = await Application.create({
    user: req.user.id,
    job: jobId,
  });

  res.json(application);
};

export const getApplications = async (req, res) => {
  const apps = await Application.find({ user: req.user.id }).populate("job");
  res.json(apps);
};