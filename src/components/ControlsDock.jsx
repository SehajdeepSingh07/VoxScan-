import React from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Volume2,
  VolumeX,
  Maximize2
} from 'lucide-react';

export default function ControlsDock({
  currentFrame,
  totalFrames,
  isPlaying,
  playSpeed,
  fitMode,
  audioEnabled,
  hudVisible,
  onTogglePlay,
  onPrevFrame,
  onNextFrame,
  onChangeSpeed,
  onToggleFitMode,
  onToggleAudio,
  onToggleFullscreen,
  onSeekFrame
}) {
  const formattedCurrent = String(currentFrame + 1).padStart(3, '0');
  const progressRatio = currentFrame / (totalFrames - 1);
  const progressPercent = Math.min(100, Math.max(0, progressRatio * 100));

  const handleTrackClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const ratio = clickX / rect.width;
    const targetFrame = Math.round(ratio * (totalFrames - 1));
    onSeekFrame(targetFrame);
  };

  return (
    <div className={`glass-dock ${hudVisible ? '' : 'hud-hidden'}`}>
      {/* Timeline Scrubber */}
      <div className="scrubber-section">
        <span className="time-readout">F: {formattedCurrent}</span>
        <div className="scrubber-track" onClick={handleTrackClick}>
          <div className="scrubber-fill" style={{ width: `${progressPercent}%` }} />
          <div className="scrubber-thumb" style={{ left: `${progressPercent}%` }} />
        </div>
        <span className="time-readout">F: {totalFrames}</span>
      </div>

      {/* Dock Controls Toolbar */}
      <div className="dock-toolbar">
        <div className="tool-group">
          <button className="dock-btn" onClick={onPrevFrame} title="Previous Frame (Left Arrow)">
            <ChevronLeft size={18} />
          </button>
          <button className="dock-btn btn-highlight" onClick={onTogglePlay} title="Play / Pause Auto-Scroll (Spacebar)">
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button className="dock-btn" onClick={onNextFrame} title="Next Frame (Right Arrow)">
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="divider" />

        <div className="tool-group">
          <span className="tool-label">Speed:</span>
          {[1, 2, 4].map(spd => (
            <button
              key={spd}
              className={`speed-btn ${playSpeed === spd ? 'active' : ''}`}
              onClick={() => onChangeSpeed(spd)}
            >
              {spd}x
            </button>
          ))}
        </div>

        <div className="divider" />

        <div className="tool-group">
          <button className="dock-btn" onClick={onToggleFitMode} title="Toggle Fit Mode (Cover / Contain) [Key: C]">
            <span className="text-pill">{fitMode.toUpperCase()}</span>
          </button>

          <button className="dock-btn" onClick={onToggleAudio} title="Toggle Audio FX">
            {audioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          <button className="dock-btn" onClick={onToggleFullscreen} title="Toggle Fullscreen [Key: F]">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
