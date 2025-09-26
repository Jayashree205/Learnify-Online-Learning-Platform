// src/pages/ProgressDashboard.js
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import "../style1.css";

export default function ProgressDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const [videoProgress, setVideoProgress] = useState(
    location.state?.videoProgress || {}
  );
  const lessons = location.state?.lessons || [];

  // 🔄 Auto-sync every 2s (live updates)
  useEffect(() => {
    const interval = setInterval(() => {
      if (location.state?.videoProgress) {
        setVideoProgress({ ...location.state.videoProgress });
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [location.state]);

  const lessonIds = Object.keys(videoProgress);
  let totalPercent = 0;

  if (lessonIds.length > 0) {
    totalPercent =
      Object.values(videoProgress).reduce((acc, val) => {
        if (val.duration) {
          return acc + (val.current / val.duration) * 100;
        }
        return acc;
      }, 0) / lessonIds.length;
  }

  const chartData = [
    { name: "Completed", value: totalPercent },
    { name: "Remaining", value: 100 - totalPercent },
  ];

  // 🔍 Map progress to lesson names
  const getLessonTitle = (lessonId) => {
    const lesson = lessons.find(
      (l) => l._id === lessonId || l.title === lessonId
    );
    return lesson ? lesson.title : lessonId;
  };

  // 📊 Bar chart data (lesson-wise)
  const barData = lessonIds.map((lessonId) => {
    const data = videoProgress[lessonId];
    const percent = data.duration ? (data.current / data.duration) * 100 : 0;
    return {
      lesson: getLessonTitle(lessonId),
      progress: Number(percent.toFixed(1)),
    };
  });

  return (
    <div className="pd-container">
      <h2>Course Progress</h2>

      {/* ✅ Overall Pie Chart */}
      <PieChart width={400} height={300}>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          outerRadius={120}
          label
        >
          <Cell fill="#4CAF50" />
          <Cell fill="#f44336" />
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>

      <p>
        <strong>Overall Progress:</strong> {totalPercent.toFixed(1)}%
      </p>

      {/* ✅ Lesson-wise Bar Graph */}
      <h3>Lesson-wise Progress</h3>
      {barData.length === 0 ? (
        <p>No lessons tracked yet.</p>
      ) : (
        <BarChart
          width={600}
          height={300}
          data={barData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="lesson" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Legend />
          <Bar dataKey="progress" fill="#2196F3" />
        </BarChart>
      )}

      {/* ✅ Lesson-wise Progress in List */}
      <ul>
        {lessonIds.map((lessonId, idx) => {
          const data = videoProgress[lessonId];
          const percent = data.duration ? (data.current / data.duration) * 100 : 0;
          return (
            <li key={idx}>
              {getLessonTitle(lessonId)}: {percent.toFixed(1)}%
            </li>
          );
        })}
      </ul>

      <button className="btn-link" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>
    </div>
  );
}
