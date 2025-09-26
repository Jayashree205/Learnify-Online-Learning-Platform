// src/pages/UpdateCourse.js
import React, { useState, useEffect } from "react";
import { getCourse, setAuthToken } from "../api";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function UpdateCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [lessons, setLessons] = useState([
    { title: "", description: "", videoUrl: "", pdfUrl: "" },
  ]);

  // Fetch course data
  useEffect(() => {
    const token = localStorage.getItem("learnify_token");
    if (token) setAuthToken(token);

    const fetchCourse = async () => {
      try {
        const res = await getCourse(id);
        const course = res.data;
        setTitle(course.title || "");
        setDescription(course.description || "");
        setLessons(
          course.lessons.length
            ? course.lessons.map((l) => ({
                title: l.title || "",
                description: l.description || "",
                videoUrl: l.videoUrl || "",
                pdfUrl: l.pdfUrl || "",
              }))
            : [{ title: "", description: "", videoUrl: "", pdfUrl: "" }]
        );
      } catch (err) {
        console.error(err);
        alert("Failed to load course");
      }
    };
    fetchCourse();
  }, [id]);

  // Add a new empty lesson
  const addLesson = () => {
    setLessons([...lessons, { title: "", description: "", videoUrl: "", pdfUrl: "" }]);
  };

  // Update lesson field
  const updateLesson = (index, field, value) => {
    const updated = [...lessons];
    updated[index][field] = value;
    setLessons(updated);
  };

  // Submit updated course
  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("learnify_token");
    if (!token) return alert("Login required");

    setAuthToken(token);

    try {
      await axios.put(
        `http://localhost:5000/api/courses/${id}`,
        { title, description, lessons },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Course updated successfully!");
      navigate(`/course/${id}`);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Update failed. Please try again.");
    }
  };

  return (
    <div className="container">
      <h2>Update Course</h2>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Course Title"
          required
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Course Description"
          rows={4}
        />

        <h4>Lessons</h4>
        {lessons.map((lesson, idx) => (
          <div key={idx} className="lesson-card">
            <input
              type="text"
              value={lesson.title}
              onChange={(e) => updateLesson(idx, "title", e.target.value)}
              placeholder="Lesson Title"
            />
            <textarea
              value={lesson.description}
              onChange={(e) => updateLesson(idx, "description", e.target.value)}
              placeholder="Lesson Description"
              rows={2}
            />
            <input
              type="text"
              value={lesson.videoUrl}
              onChange={(e) => updateLesson(idx, "videoUrl", e.target.value)}
              placeholder="Video URL"
            />
            <input
              type="text"
              value={lesson.pdfUrl}
              onChange={(e) => updateLesson(idx, "pdfUrl", e.target.value)}
              placeholder="PDF URL"
            />
          </div>
        ))}

        <button type="button" onClick={addLesson}>
          Add Lesson
        </button>
        <button type="submit">Update Course</button>
      </form>
    </div>
  );
}
