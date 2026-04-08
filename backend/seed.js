import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";

import User from "./models/User.js";
import Job from "./models/Job.js";
import Candidate from "./models/Candidate.js";
import Referral from "./models/Referral.js";
import Test from "./models/Test.js";
import Question from "./models/Question.js";
import TestResult from "./models/TestResult.js";
import Interview from "./models/Interview.js";
import Offer from "./models/Offer.js";
import Onboarding from "./models/Onboarding.js";

dotenv.config();
await connectDB();

const run = async () => {
  try {
    await Promise.all([
      User.deleteMany(),
      Job.deleteMany(),
      Candidate.deleteMany(),
      Referral.deleteMany(),
      Test.deleteMany(),
      Question.deleteMany(),
      TestResult.deleteMany(),
      Interview.deleteMany(),
      Offer.deleteMany(),
      Onboarding.deleteMany(),
    ]);

    const password = await bcrypt.hash("Password@123", 10);

    const [admin, employee, interviewer, candidateUser] = await User.insertMany([
      {
        name: "Anita HR",
        email: "admin@hireflow.com",
        password,
        role: "admin",
        department: "HR",
        designation: "HR Lead",
      },
      {
        name: "Rohit Sharma",
        email: "employee@hireflow.com",
        password,
        role: "employee",
        department: "Engineering",
        designation: "Sr Engineer",
      },
      {
        name: "Meera Iyer",
        email: "interviewer@hireflow.com",
        password,
        role: "interviewer",
        department: "Engineering",
        designation: "Tech Lead",
      },
      {
        name: "Sahil Candidate",
        email: "candidate@hireflow.com",
        password,
        role: "candidate",
        department: "NA",
        designation: "Applicant",
      },
    ]);

    const [job1, job2] = await Job.insertMany([
      {
        title: "Frontend Engineer",
        company: "HireFlow",
        description: "Build ATS UI",
        location: "Pune",
        department: "Engineering",
        experience: "2-4 years",
        openings: 2,
        postedBy: admin._id,
      },
      {
        title: "Backend Engineer",
        company: "HireFlow",
        description: "Build ATS APIs",
        location: "Mumbai",
        department: "Engineering",
        experience: "3-5 years",
        openings: 1,
        postedBy: admin._id,
      },
    ]);

    const [cand1, cand2] = await Candidate.insertMany([
      {
        name: "Sneha Kulkarni",
        email: "sneha@example.com",
        phone: "9876543210",
        resumeUrl: "https://example.com/resume-sneha.pdf",
        source: "referral",
        job: job1._id,
        referrer: employee._id,
        currentStage: "aptitude",
        stageHistory: [
          { stage: "applied", changedBy: employee._id },
          { stage: "aptitude", changedBy: admin._id },
        ],
      },
      {
        name: "Amit Patil",
        email: "amit@example.com",
        phone: "9876501234",
        resumeUrl: "https://example.com/resume-amit.pdf",
        source: "career",
        job: job2._id,
        currentStage: "technical",
        stageHistory: [
          { stage: "applied", changedBy: admin._id },
          { stage: "aptitude", changedBy: admin._id },
          { stage: "technical", changedBy: admin._id },
        ],
      },
    ]);

    await Referral.create({
      candidate: cand1._id,
      job: job1._id,
      referrer: employee._id,
      referralCode: "REF-SEED1",
      status: "submitted",
    });

    const test = await Test.create({
      title: "Aptitude Basics",
      description: "General aptitude test",
      durationMinutes: 20,
      cutoffScore: 2,
      createdBy: admin._id,
      totalMarks: 3,
    });

    const questions = await Question.insertMany([
      {
        test: test._id,
        text: "2 + 2 = ?",
        options: ["3", "4", "5", "6"],
        correctIndex: 1,
        marks: 1,
      },
      {
        test: test._id,
        text: "Capital of India?",
        options: ["Mumbai", "Delhi", "Pune", "Chennai"],
        correctIndex: 1,
        marks: 1,
      },
      {
        test: test._id,
        text: "5 * 3 = ?",
        options: ["8", "10", "15", "18"],
        correctIndex: 2,
        marks: 1,
      },
    ]);

    await TestResult.create({
      candidate: cand1._id,
      test: test._id,
      score: 2,
      status: "pass",
      startedAt: new Date(),
      submittedAt: new Date(),
      answers: [
        { question: questions[0]._id, selectedIndex: 1, isCorrect: true, marks: 1 },
        { question: questions[1]._id, selectedIndex: 1, isCorrect: true, marks: 1 },
        { question: questions[2]._id, selectedIndex: 0, isCorrect: false, marks: 0 },
      ],
    });

    await Interview.create({
      candidate: cand2._id,
      job: job2._id,
      interviewer: interviewer._id,
      type: "technical",
      scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      mode: "online",
      status: "scheduled",
    });

    await Offer.create({
      candidate: cand2._id,
      job: job2._id,
      salary: 850000,
      joiningDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
      status: "sent",
      issuedBy: admin._id,
      notes: "Standard offer package",
    });

    await Onboarding.create({
      candidate: cand2._id,
      job: job2._id,
      status: "in_progress",
      checklist: [
        { title: "Offer letter signed", done: true, doneAt: new Date() },
        { title: "PAN card uploaded", done: false },
        { title: "Address proof uploaded", done: false },
      ],
      documents: [
        { name: "Offer Letter", url: "https://example.com/offer-amit.pdf" },
      ],
    });

    console.log("Seed data inserted.");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

run();
