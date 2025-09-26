import React, { useState } from "react"; // removed useEffect
import { useNavigate, useParams } from "react-router-dom";
import "./Quiz.css";

export default function Quiz() {
  const navigate = useNavigate();
  const { id: courseId } = useParams();

  const [quizTitle, setQuizTitle] = useState("");
  const [numQuestions, setNumQuestions] = useState(1);
  const [timeLimit, setTimeLimit] = useState(5);
  const [questions, setQuestions] = useState([]);

  const optionLabels = ["A", "B", "C", "D"];

  const handleGenerateQuestions = () => {
    const qArr = Array.from({ length: numQuestions }, (_, idx) => ({
      id: idx + 1,
      question: "",
      options: ["", "", "", ""],
      correctIndex: 0,
    }));
    setQuestions(qArr);
  };

  const handleQuestionChange = (idx, field, value) => {
    const qCopy = [...questions];
    if (field.startsWith("option")) {
      const optIndex = parseInt(field.slice(-1));
      qCopy[idx].options[optIndex] = value;
    } else {
      qCopy[idx][field] = value;
    }
    setQuestions(qCopy);
  };

  const handleCorrectSelect = (qIdx, value) => {
    const qCopy = [...questions];
    const index = optionLabels.indexOf(value);
    if (index !== -1) qCopy[qIdx].correctIndex = index;
    setQuestions(qCopy);
  };

 const handleCreateQuiz = async () => {
  if (!quizTitle) return alert("Enter quiz title");
  if (
    questions.some(
      (q) => !q.question || q.options.some((opt) => !opt) || q.correctIndex === null
    )
  ) {
    return alert("Fill all questions, options, and select a correct answer");
  }

  try {
    const response = await fetch("http://localhost:5000/api/quiz/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseId,
        title: quizTitle,
        timeLimit,
        questions,
      }),
    });

    const data = await response.json();

    if (!response.ok) return alert(data.message || "Error creating quiz");

    // After saving, navigate to attend quiz
    navigate("/attend-quiz", {
      state: { courseId, quizTitle, questions, timeLimit },
    });
  } catch (error) {
    console.error(error);
    alert("Server error, try again later");
  }
};


  return (
    <div className="quiz-container">
      <h2>Create Quiz</h2>

      <div className="input-group">
        <label>Quiz Title:</label>
        <input value={quizTitle} onChange={(e) => setQuizTitle(e.target.value)} />
      </div>

      <div className="input-group">
        <label>Number of Questions:</label>
        <input
          type="number"
          min={1}
          max={50}
          value={numQuestions}
          onChange={(e) => setNumQuestions(parseInt(e.target.value))}
        />
      </div>

      <div className="input-group">
        <label>Time Limit (minutes):</label>
        <input
          type="number"
          min={1}
          value={timeLimit}
          onChange={(e) => setTimeLimit(parseInt(e.target.value))}
        />
      </div>

      <button className="btn" onClick={handleGenerateQuestions}>
        Generate Questions
      </button>

      {questions.map((q, idx) => (
        <div key={idx} className="question-card">
          <h4>Question {idx + 1}</h4>
          <input
            placeholder="Enter question text"
            value={q.question}
            onChange={(e) => handleQuestionChange(idx, "question", e.target.value)}
          />

          {optionLabels.map((label, oIdx) => (
            <div key={oIdx} className="option-row">
              <span>{label}.</span>
              <input
                placeholder={`Option ${label}`}
                value={q.options[oIdx]}
                onChange={(e) =>
                  handleQuestionChange(idx, `option${oIdx}`, e.target.value)
                }
              />
            </div>
          ))}

          <div className="input-group">
            <label>Correct Answer:</label>
            <select
              value={optionLabels[q.correctIndex]}
              onChange={(e) => handleCorrectSelect(idx, e.target.value)}
            >
              {optionLabels.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}

      {questions.length > 0 && (
        <button className="btn green-btn" onClick={handleCreateQuiz}>
          Save Quiz & Go to Attend Quiz
        </button>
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
