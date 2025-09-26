// src/pages/CourseView.js
import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getCourse } from "../api";
import YouTube from "react-youtube";
import "./CourseView.css";

export default function CourseView() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [showContent, setShowContent] = useState(false);
  const [videoProgress, setVideoProgress] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const videoRefs = useRef({});
  const ytIntervals = useRef({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCourse(id);
        setCourse(res.data);
        if (location.state?.open) setShowContent(true);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();

    // cleanup intervals on unmount
    const intervals = ytIntervals.current;
    return () => {
      Object.values(intervals).forEach(clearInterval);
    };
  }, [id, location.state]);

  // Track MP4 progress
  const handleTimeUpdate = (lessonId, e) => {
    const current = e.target.currentTime;
    const duration = e.target.duration;
    setVideoProgress((prev) => ({
      ...prev,
      [lessonId]: { current, duration },
    }));
  };

  // Track YouTube progress
  const handleYouTubeReady = (lessonId, event) => {
    const player = event.target;
    const duration = player.getDuration();

    if (ytIntervals.current[lessonId]) clearInterval(ytIntervals.current[lessonId]);

    ytIntervals.current[lessonId] = setInterval(() => {
      const state = player.getPlayerState(); // 1 = playing
      if (state === 1) {
        const current = player.getCurrentTime();
        setVideoProgress((prev) => ({
          ...prev,
          [lessonId]: { current, duration },
        }));
      }
    }, 1000);
  };

  // Extract YouTube ID
  const getYouTubeId = (url) => {
    try {
      const regExp =
        /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
      const match = url.match(regExp);
      return match && match[2].length === 11 ? match[2] : null;
    } catch {
      return null;
    }
  };

  if (!course) return <p className="loading-text">Loading course...</p>;

  return (
    <div className="cv-container">
      {/* ---------- Course Header ---------- */}
      <div className="cv-header-card">
        {course.thumbnail && (
          <img src={course.thumbnail} alt={course.title} className="cv-thumbnail" />
        )}
        <div className="cv-info">
          <h2 className="cv-title">{course.title}</h2>
          <p className="cv-description">{course.description}</p>

          <div className="cv-meta">
            <button className="btn-outline" onClick={() => setShowContent((p) => !p)}>
              {showContent ? "Close Course" : "Open Course"}
            </button>
            <button className="btn-outline" onClick={() => navigate("/dashboard")}>
              ⬅ Back
            </button>
            <button
              className="btn-primary"
              onClick={() => navigate(`/course/${id}/edit`)}
            >
              ✏️ Modify Course
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Lessons Section ---------- */}
      {showContent && (
        <div className="cv-lessons">
          <h3>Lessons</h3>
          <ul>
            {course.lessons?.length ? (
              course.lessons.map((lesson, idx) => {
                const progressData = videoProgress[lesson._id || lesson.title] || {};
                const percentWatched = progressData.duration
                  ? (progressData.current / progressData.duration) * 100
                  : 0;
                const youtubeId = getYouTubeId(lesson.videoUrl);

                return (
                  <li key={idx} className="cv-lesson-card">
                    <h4>{lesson.title}</h4>
                    <p>{lesson.description}</p>

                    {lesson.videoUrl &&
                      (youtubeId ? (
                        <YouTube
                          videoId={youtubeId}
                          className="cv-video"
                          opts={{
                            width: "100%",
                            height: "300",
                            playerVars: { autoplay: 0 },
                          }}
                          onReady={(e) =>
                            handleYouTubeReady(lesson._id || lesson.title, e)
                          }
                        />
                      ) : (
                        <video
                          className="cv-video"
                          controls
                          ref={(el) => (videoRefs.current[lesson._id || lesson.title] = el)}
                          onTimeUpdate={(e) =>
                            handleTimeUpdate(lesson._id || lesson.title, e)
                          }
                        >
                          <source src={lesson.videoUrl} type="video/mp4" />
                          Your browser does not support video.
                        </video>
                      ))}

                    {lesson.pdfUrl && (
                      <a href={lesson.pdfUrl} target="_blank" rel="noreferrer">
                        📄 View PDF
                      </a>
                    )}

                    <p>
                      <strong>Watched:</strong> {percentWatched.toFixed(1)}%
                    </p>
                  </li>
                );
              })
            ) : (
              <li>No lessons yet.</li>
            )}
          </ul>

          {/* ---------- Action Buttons ---------- */}
          <div className="cv-meta" style={{ marginTop: "20px" }}>
          <button
  className="btn-primary"
  onClick={() =>
    navigate(`/progress/${id}`, {
      state: { 
        videoProgress,
        lessons: course.lessons || []   // pass lessons here
      },
    })
  }
>
  📊 View Progress
</button>

            <button
              className="btn-outline"
              onClick={() =>
                navigate(`/quiz/${course._id}`, { state: { courseId: course._id } })
              }
            >
              ➕ Create Quiz
            </button>
            <button
              className="btn-outline"
              onClick={() =>
                navigate(`/attend-quiz`, { state: { courseId: course._id } })
              }
            >
              📝 Take Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
