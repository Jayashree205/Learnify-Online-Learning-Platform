// server/routes/progress.js
const express = require("express");
const router = express.Router();
const Progress = require("../models/Progress");

// Middleware to extract user from token
const auth = require("../middleware/auth"); // assuming you have auth middleware

// POST /api/progress/:courseId → create/update progress
router.post("/:courseId", auth, async (req, res) => {
  const { courseId } = req.params;
  const lessonsData = req.body.progress || req.body.lessons || [];

  try {
    let prog = await Progress.findOne({ course: courseId, user: req.user.id });

    if (!prog) {
      prog = new Progress({
        course: courseId,
        user: req.user.id,
        lessonsCompleted: lessonsData.map(l => l.lessonId || l.title),
      });
    } else {
      // Update lessonsCompleted
      prog.lessonsCompleted = lessonsData.map(l => l.lessonId || l.title);
    }

    // Calculate overall progress
    const totalDuration = lessonsData.reduce((acc, l) => acc + (l.duration || 0), 0);
    const totalWatched = lessonsData.reduce((acc, l) => acc + (l.watched || 0), 0);
    prog.progress = totalDuration ? (totalWatched / totalDuration) * 100 : 0;

    await prog.save();
    res.json({ message: "Progress updated", data: prog });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update progress" });
  }
});

// GET /api/progress/:courseId → fetch user progress
router.get("/:courseId", auth, async (req, res) => {
  const { courseId } = req.params;
  try {
    const prog = await Progress.findOne({ course: courseId, user: req.user.id });
    res.json(prog || { progress: 0, lessonsCompleted: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch progress" });
  }
});

module.exports = router;
