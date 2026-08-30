import React from 'react';

export default function Preloader({ loadedCount, totalFrames, isReady, hasStarted, onStart }) {
  const percent = Math.floor((loadedCount / totalFrames) * 100);
  const circleCircumference = 276.46; // 2 * Math.PI * 44
  const strokeOffset = circleCircumference - (percent / 100) * circleCircumference;

  return (
    <div className={`preloader ${hasStarted ? 'fade-out' : ''}`}>
      <div className="loader-backdrop" />
      <div className="loader-content">
        <div className="loader-spinner-wrapper">
          <svg className="loader-svg" viewBox="0 0 100 100">
            <circle className="loader-bg" cx="50" cy="50" r="44" />
            <circle
              className="loader-progress"
              cx="50"
              cy="50"
              r="44"
              style={{ strokeDashoffset: strokeOffset }}
            />
          </svg>
          <div className="loader-text-inside">
            <span>{percent}%</span>
          </div>
        </div>

        <h2 className="loader-title">SCROLL ANIMATION ENGINE</h2>
        <p className="loader-subtitle">
          Preloading 201 high-definition sequential JPG frames...
        </p>

        <div className="loader-progress-bar-track">
          <div
            className="loader-progress-bar-fill"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="loader-stats">
          <span>{loadedCount} / {totalFrames} Frames</span>
          <span>1080p JPG</span>
        </div>

        {isReady && (
          <button className="btn-primary start-btn" onClick={onStart}>
            <span>SCROLL TO EXPLORE</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
