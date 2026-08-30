import React from 'react';
import { Zap, Layers, Sliders, ShieldCheck, Cpu } from 'lucide-react';

export default function FeatureSection({ totalFrames }) {
  return (
    <section className="feature-section">
      <div className="section-container">
        <div className="section-header text-center">
          <div className="card-tag">ENGINE SPECIFICATIONS</div>
          <h2 className="section-title">Scroll-Driven Frame Animation Engine</h2>
          <p className="section-desc">
            Built with pure HTML5 Canvas rendering, high-DPI resolution scaling, and lerped scroll interpolation across all {totalFrames} frames.
          </p>
        </div>

        {/* Feature Cards Grid - Clean Tech Specs, ZERO images */}
        <div className="grid-3">
          <div className="feature-card">
            <div className="feature-icon"><Zap color="#6366f1" size={24} /></div>
            <h3>60 FPS requestAnimationFrame</h3>
            <p>
              Smooth lerp calculation (<code>current += (target - current) * 0.2</code>) guarantees seamless frame transitions synchronized directly with scroll speed.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Layers color="#06b6d4" size={24} /></div>
            <h3>{totalFrames} Preloaded Memory Textures</h3>
            <p>
              All {totalFrames} JPG frames are loaded into RAM before interaction begins, enabling zero-latency bi-directional scroll scrubbing.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Sliders color="#a855f7" size={24} /></div>
            <h3>Aspect Contain Canvas Fitting</h3>
            <p>
              Single sticky <code>canvas</code> element dynamically resizes to fill the viewport while preserving native aspect ratio without distortion or cropping.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Cpu color="#10b981" size={24} /></div>
            <h3>Hardware Accelerated</h3>
            <p>
              Uses 2D context double-buffered canvas pipeline to draw directly onto GPU surfaces with high pixel density (Retina scaling).
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><ShieldCheck color="#f59e0b" size={24} /></div>
            <h3>Zero DOM Image Overhead</h3>
            <p>
              No frame images exist as standard DOM <code>img</code> elements. Only one active frame is rendered inside the single viewport canvas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
