import React, { useEffect, useState } from "react";
import { fetchCourses } from "../api";

export default function Popular() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const getPopularCourses = async () => {
      try {
        const res = await fetchCourses();
        // Filter courses with enrollments > 5
        const popular = res.data.filter((c) => c.enrollments > 5);
        setCourses(popular);
      } catch (err) {
        console.error(err);
      }
    };
    getPopularCourses();
  }, []);

  return (
    <div>
      <h2>Popular Courses</h2>
      {courses.length === 0 ? (
        <p>No popular courses yet.</p>
      ) : (
        courses.map((c) => (
          <div key={c._id} style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px" }}>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
          </div>
        ))
      )}
    </div>
  );
}
