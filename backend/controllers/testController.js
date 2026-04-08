import Test from "../models/Test.js";
import Question from "../models/Question.js";
import TestResult from "../models/TestResult.js";
import Candidate from "../models/Candidate.js";

export const createTest = async (req, res) => {
  try {
    const { title, description, durationMinutes, cutoffScore } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const test = await Test.create({
      title,
      description,
      durationMinutes,
      cutoffScore,
      createdBy: req.user._id,
    });
    res.json(test);
  } catch (error) {
    res.status(500).json({ message: "Failed to create test" });
  }
};

export const addQuestion = async (req, res) => {
  try {
    const { testId, text, options, correctIndex, marks } = req.body;
    if (!testId || !text || !options?.length) {
      return res.status(400).json({ message: "Test, text, and options are required" });
    }

    const question = await Question.create({
      test: testId,
      text,
      options,
      correctIndex,
      marks,
    });

    const totalMarks = await Question.aggregate([
      { $match: { test: question.test } },
      { $group: { _id: "$test", total: { $sum: "$marks" } } },
    ]);

    await Test.findByIdAndUpdate(testId, {
      totalMarks: totalMarks[0]?.total || 0,
    });

    res.json(question);
  } catch (error) {
    res.status(500).json({ message: "Failed to add question" });
  }
};

export const listTests = async (req, res) => {
  try {
    const tests = await Test.find().sort({ createdAt: -1 });
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tests" });
  }
};

export const getTestDetails = async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) return res.status(404).json({ message: "Test not found" });
    const questions = await Question.find({ test: test._id });
    res.json({ test, questions });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch test" });
  }
};

export const startTest = async (req, res) => {
  try {
    const { candidateId, testId } = req.body;
    if (!candidateId || !testId) {
      return res.status(400).json({ message: "Candidate and test are required" });
    }

    const result = await TestResult.create({
      candidate: candidateId,
      test: testId,
      startedAt: new Date(),
      status: "pending",
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to start test" });
  }
};

export const submitTest = async (req, res) => {
  try {
    const { resultId, answers } = req.body;
    const result = await TestResult.findById(resultId);
    if (!result) return res.status(404).json({ message: "Result not found" });

    const questionIds = answers.map((a) => a.question);
    const questions = await Question.find({ _id: { $in: questionIds } });

    let score = 0;
    const evaluated = answers.map((a) => {
      const q = questions.find((item) => item._id.toString() === a.question);
      const isCorrect = q && q.correctIndex === a.selectedIndex;
      const marks = isCorrect ? q.marks : 0;
      score += marks;
      return { ...a, isCorrect, marks };
    });

    const test = await Test.findById(result.test);
    const status = score >= (test?.cutoffScore || 0) ? "pass" : "fail";

    result.answers = evaluated;
    result.score = score;
    result.status = status;
    result.submittedAt = new Date();
    await result.save();

    if (result.candidate) {
      const candidate = await Candidate.findById(result.candidate);
      if (candidate) {
        candidate.currentStage = status === "pass" ? "technical" : "rejected";
        candidate.stageHistory.push({
          stage: candidate.currentStage,
          notes: "Aptitude test result",
          changedBy: req.user._id,
        });
        await candidate.save();
      }
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to submit test" });
  }
};
