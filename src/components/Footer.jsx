import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer({ onScrollTop }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <div className="brand-logo">
            <span className="logo-text">MOTION<span className="highlight">FRAME</span></span>
          </div>
          <p className="footer-copy">
            201-Frame Scroll-Driven Animation Showcase • Built with React, Vite & HTML5 Canvas.
          </p>
        </div>

        <button className="back-top-btn" onClick={onScrollTop} title="Scroll back to top">
          <ArrowUp size={18} />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
}
