// server/models/Progress.js
const mongoose = require("mongoose");

const ProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },

  // Overall % completion
  progress: { type: Number, default: 0 },

  // Track lessons completed
  lessonsCompleted: [{ type: String }], // lesson IDs or titles

  // Quiz performance
  quizScores: [
    {
      quizId: { type: String },
      score: { type: Number, required: true },
      total: { type: Number, required: true },
      date: { type: Date, default: Date.now },
    },
  ],
});

module.exports = mongoose.model("Progress", ProgressSchema);
