import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

export default function Navbar({ onLogout, isAuthed }) {
  return (
    <nav className="navbar">
      {/* Left side: Logo + Brand */}
      <div className="brand">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2kCt8TgPupPcp9UVwlgptDtvFCzg-5w8KZg&s"
          alt="Learnify Logo"
          className="dashboard-logo"
        />
        <div>
          <h1 className="brand-title">Learnify</h1>
          <p className="brand-sub">Modern online learning</p>
        </div>
      </div>

      {/* Right side: Links */}
      <div className="navlinks">
        <Link to="/dashboard">Courses</Link>
        <Link to="/create-course">Create</Link>
        {isAuthed && (
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
