// src/components/ProgressBar.js
import React from "react";

export default function ProgressBar({ progress = 0 }) {
  return (
    <div className="progress-wrap">
      <div className="progress-track" role="progressbar" aria-valuenow={progress}>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="progress-label">{progress}% completed</div>
    </div>
  );
}
