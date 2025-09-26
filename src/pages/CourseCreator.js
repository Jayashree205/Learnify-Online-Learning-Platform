import React, { useState, useEffect } from "react";
import { createCourse, setAuthToken } from "../api";
import { useNavigate } from "react-router-dom";

export default function CourseCreator() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [lessons, setLessons] = useState([
    { title: "", description: "", videoUrl: "", pdfUrl: "" },
  ]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("learnify_token");
    if (token) setAuthToken(token);
  }, []);

  const addLesson = () =>
    setLessons([...lessons, { title: "", description: "", videoUrl: "", pdfUrl: "" }]);

  const updateLesson = (idx, field, value) => {
    const copy = [...lessons];
    copy[idx][field] = value;
    setLessons(copy);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("learnify_token");
    if (!token) {
      alert("Login required");
      return;
    }

    setAuthToken(token);

    try {
      const res = await createCourse({ title, description, lessons });
      alert("Course created!");
      navigate(`/course/${res.data._id}`);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Create failed");
    }
  };

  return (
    <div className="container">
      <h2>Create Course</h2>
      <form onSubmit={handleCreate}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          required
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Course description"
          rows={4}
        />

        <h4>Lessons</h4>
        {lessons.map((l, idx) => (
          <div key={idx} className="lesson-block">
            <input
              value={l.title}
              onChange={(e) => updateLesson(idx, "title", e.target.value)}
              placeholder="Lesson title"
            />
            <textarea
              value={l.description}
              onChange={(e) => updateLesson(idx, "description", e.target.value)}
              placeholder="Lesson description"
              rows={3}
            />
            <input
              value={l.videoUrl}
              onChange={(e) => updateLesson(idx, "videoUrl", e.target.value)}
              placeholder="Video URL"
            />
            <input
              value={l.pdfUrl}
              onChange={(e) => updateLesson(idx, "pdfUrl", e.target.value)}
              placeholder="PDF URL"
            />
          </div>
        ))}
        <button type="button" onClick={addLesson}>
          Add Lesson
        </button>
        <button type="submit">Create Course</button>
      </form>
    </div>
  );
}
