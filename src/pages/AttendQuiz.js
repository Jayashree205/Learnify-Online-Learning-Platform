  import React, { useState, useEffect, useCallback, useMemo } from "react";
  import { useLocation, useNavigate, useParams } from "react-router-dom";
  import "./AttendQuiz.css";

  export default function AttendQuiz() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { courseId: courseIdParam } = useParams();

    const {
      quizTitle: quizTitleFromState,
      questions: incomingQuestions,
      timeLimit: incomingTimeLimit,
      courseId: courseIdState,
    } = state || {};

    const courseId = courseIdState || courseIdParam;

    const [quizzes, setQuizzes] = useState([]);
    const [currentQuiz, setCurrentQuiz] = useState(null);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [quizStarted, setQuizStarted] = useState(false);

    const optionLabels = ["A", "B", "C", "D"];

    const questions = useMemo(() => {
      if (currentQuiz) return currentQuiz.questions || [];
      if (Array.isArray(incomingQuestions)) return incomingQuestions;
      return [];
    }, [currentQuiz, incomingQuestions]);

    const handleSelect = (qIdx, oIdx) => {
      if (submitted) return;
      setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
    };

    // ✅ Move handleSubmit above useEffect to avoid ESLint warning
    const handleSubmit = useCallback(() => {
      if (submitted) return;
      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (answers[idx] === q.correctIndex) correctCount++;
      });
      setScore(correctCount);
      setSubmitted(true);
    }, [answers, questions, submitted]);

    // Initialize time left when quiz changes
    useEffect(() => {
      if (currentQuiz) {
        setTimeLeft(Math.max(0, currentQuiz.timeLimit) * 60);
      } else if (incomingTimeLimit) {
        setTimeLeft(Math.max(0, incomingTimeLimit) * 60);
      }
    }, [currentQuiz, incomingTimeLimit]);

    // Countdown timer
    useEffect(() => {
      if (!quizStarted || submitted) return;

      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 0) {
            clearInterval(timer);
            handleSubmit(); // auto-submit when time ends
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }, [quizStarted, submitted, handleSubmit]);

    // Fetch quizzes from backend
    useEffect(() => {
      if (!courseId) return;

      const fetchQuizzes = async () => {
        try {
          const res = await fetch(`http://localhost:5000/api/quiz/${courseId}`);
          const data = await res.json();
          setQuizzes(data);
        } catch (error) {
          console.error(error);
        }
      };

      fetchQuizzes();
    }, [courseId]);

    const handleStartQuiz = (quiz) => {
      setCurrentQuiz(quiz);
      setQuizStarted(true);
      setAnswers({});
      setSubmitted(false);
      setScore(0);
    };

    if (!quizStarted) {
      return (
        <div className="quiz-container">
          <h2>{quizTitleFromState || "Select a Quiz"}</h2>
          {quizzes.length === 0 ? (
            <p>No quiz found for this course.</p>
          ) : (
            <div>
              {quizzes.map((q) => (
                <div key={q._id} className="question-card">
                  <h4>{q.title}</h4>
                  <p>Questions: {q.questions.length}</p>
                  <p>Time Limit: {q.timeLimit} minutes</p>
                  <button
                    className="btn green-btn"
                    onClick={() => handleStartQuiz(q)}
                  >
                    Start Quiz
                  </button>
                </div>
              ))}
            </div>
          )}
          <button
            className="btn back-btn"
            onClick={() => navigate(`/course/${courseId}`)}
          >
            ⬅ Back to Course
          </button>
        </div>
      );
    }

    const minutes = Math.max(0, Math.floor(timeLeft / 60));
    const seconds = Math.max(0, timeLeft % 60)
      .toString()
      .padStart(2, "0");

    return (
      <div className="quiz-container">
        <h2>{currentQuiz?.title || quizTitleFromState}</h2>
        {!submitted && (
          <div className="timer">
            Time Left: {minutes}:{seconds}
          </div>
        )}

        {questions.map((q, idx) => (
          <div key={idx} className="question-card">
            <h4>
              Q{idx + 1}: {q.question}
            </h4>
           {q.options.map((opt, oIdx) => (
  <div key={oIdx} className="option-row">
    <label>
      <input
        type="radio"
        name={`q-${idx}`}
        checked={answers[idx] === oIdx}
        onChange={() => handleSelect(idx, oIdx)}
        disabled={submitted}
      />
      <span>{optionLabels[oIdx]}. {opt}</span>
    </label>
  </div>
))}

          </div>
        ))}

        {!submitted && (
          <button className="btn green-btn" onClick={handleSubmit}>
            Submit Quiz
          </button>
        )}

        {submitted && (
          <div className="score-text">
            ✅ You scored {score} / {questions.length}
          </div>
        )}

        <button
          className="btn back-btn"
          onClick={() => navigate(`/course/${courseId}`)}
        >
          ⬅ Back to Course
        </button>
      </div>
    );
  }
