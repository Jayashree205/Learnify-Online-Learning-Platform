import React, { useEffect, useState } from "react";
import { fetchCourses } from "../api";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetchCourses()
      .then((res) => setCourses(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleOpen = (id) => navigate(`/course/${id}`);

  return (
    <div className="container">
      {/* Navbar with Logo */}
      <div className="dashboard-header">
        <h2 className="page-title">Explore courses</h2>
        {/* Logo removed to avoid duplication */}
      </div>

      {/* Courses Grid */}
      <div className="grid">
        {loading && <div className="card">Loading courses...</div>}

        {courses.map((c) => (
          <div key={c._id} className="card course-card">
            <div className="course-header">
              <h3>{c.title}</h3>
            </div>
            <p className="muted">{c.description}</p>
            <div className="card-actions">
              <button className="btn-light" onClick={() => handleOpen(c._id)}>
                Open
              </button>
            </div>
          </div>
        ))}

        {!loading && courses.length === 0 && (
          <div className="card">No courses yet. Create one!</div>
        )}
      </div>
    </div>
  );
}
