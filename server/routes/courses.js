const express = require("express");
const mongoose = require("mongoose");
const Course = require("../models/Course");

const router = express.Router();

// ✅ Get all courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    console.error("Error fetching courses:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ Get a course by ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ msg: "Invalid course ID" });

  try {
    const course = await Course.findById(id);
    if (!course) return res.status(404).json({ msg: "Course not found" });
    res.json(course);
  } catch (err) {
    console.error("Error fetching course:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ Create a new course
router.post("/", async (req, res) => {
  try {
    const { title, description, price, lessons } = req.body;
    if (!title || !description)
      return res.status(400).json({ msg: "Title and description are required" });

    const newCourse = new Course({
      title,
      description,
      price: price || 0,
      lessons: lessons
        ? lessons.map((l) => ({
            title: l.title || "",
            description: l.description || "",
            videoUrl: l.videoUrl || "",
            pdfUrl: l.pdfUrl || "",
          }))
        : [],
    });

    await newCourse.save();
    res.status(201).json(newCourse);
  } catch (err) {
    console.error("Error creating course:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ Update a course
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description, lessons } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ msg: "Invalid course ID" });

  try {
    const course = await Course.findById(id);
    if (!course) return res.status(404).json({ msg: "Course not found" });

    course.title = title || course.title;
    course.description = description || course.description;

    if (lessons && Array.isArray(lessons)) {
      course.lessons = lessons.map((l) => ({
        title: l.title || "",
        description: l.description || "",
        videoUrl: l.videoUrl || "",
        pdfUrl: l.pdfUrl || "",
      }));
    }

    await course.save();
    res.json(course);
  } catch (err) {
    console.error("Error updating course:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ Delete a course
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ msg: "Invalid course ID" });

  try {
    const deletedCourse = await Course.findByIdAndDelete(id);
    if (!deletedCourse) return res.status(404).json({ msg: "Course not found" });
    res.json({ msg: "Course deleted" });
  } catch (err) {
    console.error("Error deleting course:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
