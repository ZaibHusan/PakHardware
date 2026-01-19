import React, { useEffect, useState } from "react";
import "./FakeProgressBar.css";

export default function FakeProgressBar({ isActive, done }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setProgress(0);
      return;
    }

    setProgress(5);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return prev; // hard stop at 90
        const increment = Math.random() * 6 + 3; // 3–9 random steps
        return Math.min(prev + increment, 90);
      });
    }, 350);

    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    if (done) {
      setTimeout(() => {
        setProgress(100);
      }, 600); // small dramatic pause before 100
    }
  }, [done]);

  if (!isActive) return null;

  return (
    <div className="progress-overlay">
      <div className="progress-box">
        <p className="progress-title">Uploading Product</p>
        <p className="progress-subtitle">Please wait while we process your data</p>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          >
            <span className="progress-shimmer" />
          </div>
        </div>

        <div className="progress-footer">
          <span className="progress-percent">{Math.floor(progress)}%</span>
          <span className="progress-status">
            {progress < 90 && "Processing..."}
            {progress >= 90 && !done && "Finalizing..."}
            {progress === 100 && "Done ✔"}
          </span>
        </div>
      </div>
    </div>
  );
}
