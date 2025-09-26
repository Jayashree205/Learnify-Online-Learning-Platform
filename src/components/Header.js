// src/components/Header.js
import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header flex items-center justify-between p-4">
      <div className="logo">
        <Link to="/">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2kCt8TgPupPcp9UVwlgptDtvFCzg-5w8KZg&s" 
            alt="Learnify Logo" 
            className="h-10 w-auto" 
          />
        </Link>
      </div>
      <nav className="flex items-center space-x-8">
        <Link to="/">Courses</Link>
        <Link to="/popular">Popular</Link>
        <Link to="/create">Create</Link>
      </nav>
    </header>
  );
}
