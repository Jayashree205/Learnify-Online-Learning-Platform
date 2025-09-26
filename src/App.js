import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import "./App.css";
import Navbar from "./components/Navbar";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CourseCreator from "./pages/CourseCreator";
import CourseView from "./pages/CourseView";
import Checkout from "./pages/Checkout";
import Popular from "./pages/Popular";
import UpdateCourse from "./pages/UpdateCourse";
import ProgressDashboard from "./pages/ProgressDashboard";
import Quiz from "./pages/Quiz";
import AttendQuiz from "./pages/AttendQuiz";

import { setAuthToken } from "./api";

function App() {
  const [userToken, setUserToken] = useState(localStorage.getItem("learnify_token") || null);

  useEffect(() => {
    setAuthToken(userToken);
  }, [userToken]);

  const handleLogin = (token) => {
    localStorage.setItem("learnify_token", token);
    setUserToken(token);
  };

  const handleLogout = () => {
    localStorage.removeItem("learnify_token");
    setUserToken(null);
  };

  return (
    <Router>
      <Navbar onLogout={handleLogout} isAuthed={!!userToken} />
      <main className="main">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route
            path="/login"
            element={userToken ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />}
          />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={userToken ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/create-course" element={userToken ? <CourseCreator /> : <Navigate to="/login" />} />
          <Route path="/course/:id" element={<CourseView />} />
          <Route path="/course/:id/edit" element={userToken ? <UpdateCourse /> : <Navigate to="/login" />} />
          <Route path="/checkout/:id" element={<Checkout />} />
          <Route path="/popular" element={<Popular />} />
          <Route path="/progress/:id" element={userToken ? <ProgressDashboard /> : <Navigate to="/login" />} />
          <Route path="/quiz/:id" element={userToken ? <Quiz /> : <Navigate to="/login" />} />
          <Route path="/attend-quiz" element={userToken ? <AttendQuiz /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
