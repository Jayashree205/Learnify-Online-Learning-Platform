const express = require("express");
const router = express.Router();
const Quiz = require("../models/Quiz");

// @route   POST /api/quiz/create
// @desc    Create a new quiz
router.post("/create", async (req, res) => {
  try {
    const { courseId, title, timeLimit, questions } = req.body;

    if (!courseId || !title || !questions || !timeLimit) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const quiz = new Quiz({ courseId, title, timeLimit, questions });
    await quiz.save();

    res.status(201).json({ message: "Quiz created", quiz });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/quiz/:courseId
// @desc    Get all quizzes for a course
router.get("/:courseId", async (req, res) => {
  try {
    const { courseId } = req.params;
    const quizzes = await Quiz.find({ courseId }).sort({ createdAt: -1 });
    res.json(quizzes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/quiz/quiz/:quizId
// @desc    Get a single quiz by ID
router.get("/quiz/:quizId", async (req, res) => {
  try {
    const { quizId } = req.params;
    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    res.json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
