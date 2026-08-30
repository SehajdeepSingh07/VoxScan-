import React, { useState, useEffect, useRef, useCallback } from 'react';

const TOTAL_FRAMES = 201;
const FRAME_PATH = (index) => `/frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

export default function App() {
  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
const handleBackendCall = async (endpoint, type = 'text', payload = '') => {
    try {
      let response;
      // Yahan hum URL ke aage se /api hata kar seedha check karte hain ya proper path dete hain
      const url = `http://localhost:8000/api/${endpoint}`;
      
      if (type === 'text') {
        const formData = new FormData();
        formData.append("text", payload);
        response = await fetch(url, {
          method: "POST",
          body: formData,
        });
      } else if (type === 'file') {
        const formData = new FormData();
        formData.append("file", payload);
        response = await fetch(url, {
          method: "POST",
          body: formData,
        });
      }
      
      const data = await response.json();
      alert("Backend Response: " + JSON.stringify(data));
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const canvasRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const framesRef = useRef(new Array(TOTAL_FRAMES));
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastRenderedFrameRef = useRef(-1);

  // Draw Frame function with aspect-ratio COVER fitting centered relative to main content area
  const drawFrame = useCallback((frameIdx) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let img = framesRef.current[frameIdx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      img = framesRef.current.find(f => f && f.complete && f.naturalWidth > 0);
    }

    if (!img || !img.complete || img.naturalWidth === 0) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Uniform deep dark background fill
    ctx.fillStyle = '#111216';
    ctx.fillRect(0, 0, width, height);

    // Sidebar offset calculation: 240px (w-60) on desktop (>=768px), 0px on mobile
    const sidebarWidth = width >= 768 ? 240 : 0;
    const contentWidth = width - sidebarWidth;

    // COVER calculation using Math.max
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    const drawWidth = img.naturalWidth * scale;
    const drawHeight = img.naturalHeight * scale;

    // Center image relative to available main content area (between sidebar and right screen edge)
    const offsetX = sidebarWidth + (contentWidth - drawWidth) / 2;
    const offsetY = (height - drawHeight) / 2;

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.restore();
  }, []);

  // Preloading 201 Frames into memory
  useEffect(() => {
    let loadedCounter = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const path = FRAME_PATH(i);
      img.src = path;

      img.onload = () => {
        loadedCounter++;
        framesRef.current[i - 1] = img;
        setLoadedCount(loadedCounter);

        if (i === 1) {
          drawFrame(0);
          setIsReady(true);
        }

        if (loadedCounter === TOTAL_FRAMES) {
          setIsReady(true);
          drawFrame(0);
        }
      };

      img.onerror = () => {
        loadedCounter++;
        setLoadedCount(loadedCounter);
        if (loadedCounter === TOTAL_FRAMES) {
          setIsReady(true);
        }
      };
    }
  }, [drawFrame]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      const frameToDraw = Math.max(0, Math.round(currentFrameRef.current));
      drawFrame(frameToDraw);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame]);

  // Continuous RAF loop with smooth 0.08 interpolation factor
  useEffect(() => {
    let animationFrameId;

    const loop = () => {
      const section = scrollContainerRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        const scrollDistance = section.offsetHeight - window.innerHeight;

        if (scrollDistance > 0) {
          const progress = -rect.top / scrollDistance;
          const clampedProgress = Math.max(0, Math.min(1, progress));
          targetFrameRef.current = clampedProgress * (TOTAL_FRAMES - 1);
        }
      }

      // Smooth interpolation factor (0.08) for liquid cinematic motion
      currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * 0.08;
      const roundedFrame = Math.round(currentFrameRef.current);

      if (roundedFrame !== lastRenderedFrameRef.current) {
        drawFrame(roundedFrame);
        lastRenderedFrameRef.current = roundedFrame;
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [drawFrame]);

  const loadPercent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <div className="app-main text-on-surface">
      {/* Loading Overlay */}
      <div className={`preloader ${isReady ? 'fade-out' : ''}`}>
        <div className="loader-text">Loading VoxScan Experience... {loadPercent}%</div>
        <div className="loader-bar-bg">
          <div className="loader-bar-fill" style={{ width: `${loadPercent}%` }} />
        </div>
      </div>

      {/* DIRECT TOP-LEVEL CHILD: GLOBAL FIXED FULL-SCREEN CANVAS (z-index: 0) */}
      <canvas ref={canvasRef} id="animation-canvas" />

      {/* WEBSITE CONTENT WRAPPER (z-index: 10) */}
      <div className="website-content">
        {/* PAGE 1 — VOXSCAN LANDING HERO (100vh, Opaque Background, z-index: 20) */}
        <section className="page1-container min-h-screen flex flex-col items-center justify-center relative w-full border-b border-outline-variant overflow-hidden shrink-0">
          <div className="glow-effect"></div>
          <div className="text-center flex flex-col gap-stack-sm items-center z-10 px-margin-mobile">
            <h1 className="font-headline-xl text-5xl md:text-[80px] text-primary tracking-tight leading-none mb-2">VoxScan</h1>
            <p className="font-body-lg text-lg md:text-2xl text-on-surface-variant font-light tracking-wide opacity-80 max-w-2xl mx-auto">
              Precision Media Transformation at Your Fingertips.
            </p>
          </div>
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-on-surface-variant opacity-60">
            <span className="font-label-caps text-label-caps tracking-widest">SCROLL</span>
            <span className="material-symbols-outlined animate-bounce">arrow_downward</span>
          </div>
        </section>

        {/* SECTION 2 — 250vh ANIMATION SECTION (Canvas Background + Page 2 Foreground) */}
        <div ref={scrollContainerRef} className="animation-section">
          <div className="animation-sticky">
            {/* Layer 10: Page 2 VoxScan Studio Foreground */}
            <div className="page2-overlay-layer">
              <div className="flex flex-1 w-full relative bg-transparent min-h-screen">
                {/* SideNavBar - Glassmorphic Translucent Background */}
                <nav className="hidden md:flex sticky top-0 h-screen flex-col pt-16 pb-6 z-40 vox-sidebar-glass border-r border-outline-variant/40 w-60 shrink-0">
                  <div className="px-5 mb-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary-fixed-dim flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-secondary-fixed text-sm font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                        graphic_eq
                      </span>
                    </div>
                    <div>
                      <h2 className="text-headline-md font-headline-md text-primary tracking-tighter text-base">VoxScan Studio</h2>
                      <p className="text-label-caps font-label-caps text-on-surface-variant text-[11px]">Media Transformation</p>
                    </div>
                  </div>
                  <div className="px-4 mb-4">
                    <button className="w-full bg-primary-fixed/90 text-on-primary-fixed font-button-text text-button-text py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-colors duration-200 shadow-lg text-xs font-semibold">
                      <span className="material-symbols-outlined text-sm">add</span>
                      Start New Scan
                    </button>
                  </div>
                  <ul className="flex-1 space-y-1">
                    {[
                      { id: 'Home', label: 'Home', icon: 'home' },
                      { id: 'ImgText', label: 'Image to Text', icon: 'description' },
                      { id: 'ImgAudio', label: 'Image to Audio', icon: 'audiotrack' },
                      { id: 'TxtAudio', label: 'Text to Audio', icon: 'keyboard_voice' }
                    ].map(item => (
                      <li key={item.id}>
                        <button
                          onClick={() => setActiveTab(item.id)}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all border-l-4 ${
                            activeTab === item.id
                              ? 'text-secondary-fixed-dim border-secondary-fixed-dim bg-surface-container-high/80 font-bold translate-x-1'
                              : 'text-on-surface-variant border-transparent hover:bg-surface-container-high/60 hover:text-primary'
                          }`}
                        >
                          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: activeTab === item.id ? "'FILL' 1" : "'FILL' 0" }}>
                            {item.icon}
                          </span>
                          <span className="text-body-md font-body-md text-sm">{item.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-auto space-y-1 border-t border-outline-variant/40 pt-3 mx-4">
                    <li>
                      <a className="flex items-center gap-3 text-on-surface-variant px-4 py-1.5 hover:bg-surface-container-high/60 hover:text-primary transition-all rounded-md" href="#">
                        <span className="material-symbols-outlined text-xs">download</span>
                        <span className="text-body-md font-body-md text-xs">Export</span>
                      </a>
                    </li>
                    <li>
                      <a className="flex items-center gap-3 text-on-surface-variant px-4 py-1.5 hover:bg-surface-container-high/60 hover:text-primary transition-all rounded-md" href="#">
                        <span className="material-symbols-outlined text-xs">settings</span>
                        <span className="text-body-md font-body-md text-xs">Settings</span>
                      </a>
                    </li>
                    <li>
                      <a className="flex items-center gap-3 text-on-surface-variant px-4 py-1.5 hover:bg-surface-container-high/60 hover:text-primary transition-all rounded-md" href="#">
                        <span className="material-symbols-outlined text-xs">logout</span>
                        <span className="text-body-md font-body-md text-xs">Logout</span>
                      </a>
                    </li>
                  </ul>
                </nav>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col min-w-0 min-h-screen bg-transparent">
                  {/* TopAppBar */}
                  <header className="sticky top-0 z-30 flex justify-between items-center w-full px-margin-mobile md:px-8 py-3 mx-auto vox-header-glass border-b border-outline-variant/40">
                    <div className="flex items-center md:hidden">
                      <h1 className="text-headline-md font-headline-md font-bold text-primary tracking-tighter">VoxScan</h1>
                    </div>
                    <div className="hidden md:block"></div>
                    <div className="flex items-center gap-6">
                      <nav className="hidden md:flex items-center gap-6">
                        <a className="text-secondary-fixed-dim font-bold text-label-caps font-label-caps tracking-wider hover:text-secondary-fixed-dim transition-colors duration-200 text-xs" href="#">HOME</a>
                        <a className="text-on-surface-variant font-medium text-label-caps font-label-caps tracking-wider hover:text-secondary-fixed-dim transition-colors duration-200 flex items-center gap-1 text-xs" href="#">
                          LANGUAGE <span className="material-symbols-outlined text-[14px]">expand_more</span>
                        </a>
                      </nav>
                      <div className="flex items-center gap-4">
                        <button className="text-on-surface-variant hover:text-secondary-fixed-dim transition-colors scale-95 duration-150 rounded-full hover:bg-surface-container/60 p-1.5">
                          <span className="material-symbols-outlined text-xl">account_circle</span>
                        </button>
                      </div>
                    </div>
                  </header>

                  {/* Dashboard Content - 3 Side-by-Side Cards (15-20% Larger & Shifted Downward) */}
                  <main className="flex-1 flex flex-col justify-center px-margin-mobile md:px-12 py-14 md:py-16 gap-12 max-w-7xl mx-auto w-full mt-2">
                    {/* Header Title & Subtitle */}
                    <div className="text-center flex flex-col gap-3.5 items-center z-10">
                      <h2 className="text-primary font-headline-xl tracking-tight leading-tight" style={{ fontSize: 'clamp(48px, 5vw, 74px)' }}>
                        Transform Media with Precision.
                      </h2>
                      <p className="text-on-surface-variant font-body-lg text-base md:text-xl font-light tracking-wide opacity-90 max-w-2xl mx-auto">
                        Studio-grade tools to convert images to text, text to lifelike audio, and analyze complex visual data instantly.
                      </p>
                    </div>

                    {/* 3 Side-by-Side Cards (15-20% Larger: min-h-[360px], p-9 md:p-10, text-2xl title) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full z-10">
                      {/* Card 1: Image to Text */}
                      <button 
  onClick={() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = e => {
      const file = e.target.files[0];
      if (file) handleBackendCall('image-to-text', 'file', file);
    };
    input.click();
  }}
  className="group flex flex-col justify-between p-9 md:p-10 vox-card-glass rounded-2xl border border-outline-variant/60 top-light-highlight transition-all duration-300 hover:-translate-y-1.5 glow-hover text-left shadow-2xl min-h-[360px] relative overflow-hidden"
>
  <div>
    <div className="w-16 h-16 rounded-xl bg-surface/80 flex items-center justify-center border border-outline-variant group-hover:border-secondary-fixed-dim transition-colors mb-6 shadow-inner">
      <span className="material-symbols-outlined text-primary group-hover:text-secondary-fixed-dim transition-colors text-3xl">description</span>
    </div>
    <h3 className="text-headline-md font-headline-md text-primary text-2xl font-bold tracking-tight mb-3">Image to Text</h3>
    <p className="text-body-md font-body-md text-on-surface-variant text-base leading-relaxed opacity-85">Extract highly accurate text from any image using state-of-the-art vision models.</p>
  </div>
  <div className="flex items-center justify-between pt-6 border-t border-outline-variant/30 mt-8 w-full">
    <span className="text-xs font-label-caps text-on-surface-variant/70 tracking-wider">WORKFLOW v2.4</span>
    <span className="text-secondary-fixed-dim font-bold text-base flex items-center gap-1 group-hover:translate-x-1 transition-transform">
      Start <span className="material-symbols-outlined text-lg">arrow_forward</span>
    </span>
  </div>
</button>

                      {/* Card 2: Image to Audio */}
                      <button 
  onClick={() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = e => {
      const file = e.target.files[0];
      if (file) handleBackendCall('image-to-audio', 'file', file);
    };
    input.click();
  }}
  className="group flex flex-col justify-between p-9 md:p-10 vox-card-glass rounded-2xl border border-outline-variant/60 top-light-highlight transition-all duration-300 hover:-translate-y-1.5 glow-hover text-left shadow-2xl min-h-[360px] relative overflow-hidden"
>
  <div>
    <div className="w-16 h-16 rounded-xl bg-surface/80 flex items-center justify-center border border-outline-variant group-hover:border-secondary-fixed-dim transition-colors mb-6 shadow-inner">
      <span className="material-symbols-outlined text-primary group-hover:text-secondary-fixed-dim transition-colors text-3xl">audiotrack</span>
    </div>
    <h3 className="text-headline-md font-headline-md text-primary text-2xl font-bold tracking-tight mb-3">Image to Audio</h3>
    <p className="text-body-md font-body-md text-on-surface-variant text-base leading-relaxed opacity-85">Generate rich, descriptive voice narratives directly from visual inputs.</p>
  </div>
  <div className="flex items-center justify-between pt-6 border-t border-outline-variant/30 mt-8 w-full">
    <span className="text-xs font-label-caps text-on-surface-variant/70 tracking-wider">AUDIO SCAN</span>
    <span className="text-secondary-fixed-dim font-bold text-base flex items-center gap-1 group-hover:translate-x-1 transition-transform">
      Start <span className="material-symbols-outlined text-lg">arrow_forward</span>
    </span>
  </div>
</button>

                      {/* Card 3: Text to Audio */}
                      <button 
  onClick={() => {
    const userInput = prompt("Enter text to convert to audio:");
    if (userInput) handleBackendCall('text-to-audio', 'text', userInput);
  }}
  className="group flex flex-col justify-between p-9 md:p-10 vox-card-glass rounded-2xl border border-outline-variant/60 top-light-highlight transition-all duration-300 hover:-translate-y-1.5 glow-hover text-left shadow-2xl min-h-[360px] relative overflow-hidden"
>
  <div>
    <div className="w-16 h-16 rounded-xl bg-surface/80 flex items-center justify-center border border-outline-variant group-hover:border-secondary-fixed-dim transition-colors mb-6 shadow-inner">
      <span className="material-symbols-outlined text-primary group-hover:text-secondary-fixed-dim transition-colors text-3xl">keyboard_voice</span>
    </div>
    <h3 className="text-headline-md font-headline-md text-primary text-2xl font-bold tracking-tight mb-3">Text to Audio</h3>
    <p className="text-body-md font-body-md text-on-surface-variant text-base leading-relaxed opacity-85">Convert scripts, documents, and transcripts into lifelike, studio-grade speech.</p>
  </div>
  <div className="flex items-center justify-between pt-6 border-t border-outline-variant/30 mt-8 w-full">
    <span className="text-xs font-label-caps text-on-surface-variant/70 tracking-wider">SPEECH SYNTH</span>
    <span className="text-secondary-fixed-dim font-bold text-base flex items-center gap-1 group-hover:translate-x-1 transition-transform">
      Start <span className="material-symbols-outlined text-lg">arrow_forward</span>
    </span>
  </div>
</button>
                    </div>
                  </main>

                  {/* Footer */}
                  <footer className="w-full py-5 px-margin-mobile md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 vox-hero-card-glass border-t border-outline-variant/40 mt-auto">
                    <p className="text-label-caps font-label-caps text-on-surface-variant text-xs">
                      © 2024 VoxScan AI. Precision Media Conversion.
                    </p>
                    <div className="flex gap-6">
                      <a className="text-label-caps font-label-caps text-on-surface-variant hover:text-secondary-fixed-dim transition-opacity opacity-80 hover:opacity-100 text-xs" href="#">Terms of Service</a>
                      <a className="text-label-caps font-label-caps text-on-surface-variant hover:text-secondary-fixed-dim transition-opacity opacity-80 hover:opacity-100 text-xs" href="#">Privacy Policy</a>
                      <a className="text-label-caps font-label-caps text-on-surface-variant hover:text-secondary-fixed-dim transition-opacity opacity-80 hover:opacity-100 text-xs" href="#">Help Center</a>
                    </div>
                  </footer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
