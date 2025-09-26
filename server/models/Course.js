const mongoose = require("mongoose");

// Each lesson now includes a description
const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" }, // ✅ added description
  videoUrl: { type: String, default: "" },
  pdfUrl: { type: String, default: "" },
});

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, default: 0 },
    lessons: [lessonSchema],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
