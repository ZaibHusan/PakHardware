import React from "react";
import "./ProgressLoader.css";

export default function ProgressLoader({
  isActive = false,
  progress = 0,
  text = "Processing..."
}) {
  if (!isActive) return null;

  return (
    <div className="progress-overlay">
      <div className="progress-box">
        <p className="progress-text">
          {text} {progress}%
        </p>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
