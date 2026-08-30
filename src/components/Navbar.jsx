import React from 'react';
import { HelpCircle, Eye, EyeOff, Sparkles } from 'lucide-react';

export default function Navbar({
  currentFrame,
  totalFrames,
  fps,
  hudVisible,
  onToggleHud,
  onOpenShortcuts
}) {
  const formattedFrame = String(currentFrame + 1).padStart(3, '0');

  return (
    <header className={`glass-navbar ${hudVisible ? '' : 'hud-hidden'}`}>
      <div className="nav-left">
        <div className="brand-logo">
          <span className="logo-icon"><Sparkles size={18} color="#6366f1" /></span>
          <span className="logo-text">MOTION<span className="highlight">FRAME</span></span>
        </div>
        <div className="badge badge-fps">
          <span className="dot green"></span>
          <span>{fps} FPS</span>
        </div>
      </div>

      <div className="nav-center">
        <div className="frame-pill">
          <span className="label">FRAME</span>
          <span className="value">{formattedFrame}</span>
          <span className="total">/ {totalFrames}</span>
        </div>
      </div>

      <div className="nav-right">
        <button className="nav-btn" onClick={onOpenShortcuts} title="Keyboard Shortcuts (Key: ?)">
          <HelpCircle size={16} />
          <span>Shortcuts</span>
        </button>
        <button
          className={`nav-btn ${hudVisible ? 'active' : ''}`}
          onClick={onToggleHud}
          title="Toggle Clean HUD (Key: H)"
        >
          {hudVisible ? <Eye size={16} /> : <EyeOff size={16} />}
          <span>HUD</span>
        </button>
      </div>
    </header>
  );
}
