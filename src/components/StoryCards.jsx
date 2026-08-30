import React from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';

export default function StoryCards({ scrollPercent, onReplay }) {
  return (
    <div className="cards-container">
      {/* Card 1 (0% - 18%) */}
      <div className={`story-card card-1 ${scrollPercent >= 0 && scrollPercent <= 18 ? 'active' : ''}`}>
        <div className="card-tag">PHASE 01 • SCROLL ANIMATION</div>
        <h1 className="card-title">Fluid Frame Motion</h1>
        <p className="card-desc">
          Scroll down to scrub through all 201 sequential 1080p image frames with lerped frame smoothing on HTML5 Canvas.
        </p>
        <div className="card-footer">
          <span className="scroll-hint">
            SCROLL TO EXPLORE <ChevronDown size={14} className="bounce-arrow" />
          </span>
        </div>
      </div>

      {/* Card 2 (20% - 38%) */}
      <div className={`story-card card-2 ${scrollPercent >= 20 && scrollPercent <= 38 ? 'active' : ''}`}>
        <div className="card-tag">PHASE 02 • ZERO LAG INTERPOLATION</div>
        <h2 className="card-title">Butter-Smooth 60 FPS</h2>
        <p className="card-desc">
          Using requestAnimationFrame and preloaded memory textures, frame transitions are calculated instantaneously on scroll.
        </p>
      </div>

      {/* Card 3 (40% - 58%) */}
      <div className={`story-card card-3 ${scrollPercent >= 40 && scrollPercent <= 58 ? 'active' : ''}`}>
        <div className="card-tag">PHASE 03 • CINEMATIC SCRUBBING</div>
        <h2 className="card-title">Bi-Directional Scroll</h2>
        <p className="card-desc">
          Scrolling down advances frames 1 → 201. Scrolling up reverses the animation smoothly back to frame 1.
        </p>
      </div>

      {/* Card 4 (60% - 78%) */}
      <div className={`story-card card-4 ${scrollPercent >= 60 && scrollPercent <= 78 ? 'active' : ''}`}>
        <div className="card-tag">PHASE 04 • HIGH RESOLUTION DETAIL</div>
        <h2 className="card-title">1920×1080 Aspect Ratio</h2>
        <p className="card-desc">
          Retina scale mapping maintains exact crispness with Object-Fit Contain mode ensuring no unwanted cropping or stretching.
        </p>
      </div>

      {/* Card 5 (80% - 100%) */}
      <div className={`story-card card-5 ${scrollPercent >= 80 && scrollPercent <= 100 ? 'active' : ''}`}>
        <div className="card-tag">PHASE 05 • SEQUENCE COMPLETE</div>
        <h2 className="card-title">Full 201 Frame Experience</h2>
        <p className="card-desc">
          You have rendered the complete 201 frame sequence. Scrub back up or click Replay to restart the animation.
        </p>
        <button className="btn-primary mini-btn" onClick={onReplay}>
          <RotateCcw size={14} />
          <span>Replay Sequence</span>
        </button>
      </div>
    </div>
  );
}
