// ==========================================================================
// SCROLL FRAME ANIMATION ENGINE
// ==========================================================================

const TOTAL_FRAMES = 201;
const FRAME_PATH = (index) => `/frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

// State Management
const state = {
  images: [],
  loadedCount: 0,
  targetFrame: 0,
  currentFrame: 0,
  fitMode: 'cover', // 'cover' or 'contain'
  isPlaying: false,
  playSpeed: 1, // 1x, 2x, 4x
  audioEnabled: false,
  hudVisible: true,
  lastFrameTime: performance.now(),
  fps: 60,
  isDraggingScrubber: false
};

// DOM Elements
const el = {
  preloader: document.getElementById('preloader'),
  preloadCircle: document.getElementById('loader-circle'),
  preloadPercent: document.getElementById('preload-percent'),
  preloadBar: document.getElementById('preload-bar'),
  preloadCount: document.getElementById('preload-count'),
  startBtn: document.getElementById('start-btn'),
  
  navbar: document.getElementById('navbar'),
  hudFrameNum: document.getElementById('hud-frame-num'),
  fpsCounter: document.getElementById('fps-counter'),
  
  canvas: document.getElementById('hero-canvas'),
  scrollContainer: document.getElementById('scroll-container'),
  cards: document.querySelectorAll('.story-card'),
  verticalFill: document.getElementById('vertical-fill'),
  
  hudDock: document.getElementById('hud-dock'),
  scrubberTrack: document.getElementById('scrubber-track'),
  scrubberFill: document.getElementById('scrubber-fill'),
  scrubberThumb: document.getElementById('scrubber-thumb'),
  scrubberCurrent: document.getElementById('scrubber-current'),
  
  btnPlayPause: document.getElementById('btn-play-pause'),
  playIcon: document.getElementById('play-icon'),
  pauseIcon: document.getElementById('pause-icon'),
  btnPrevFrame: document.getElementById('btn-prev-frame'),
  btnNextFrame: document.getElementById('btn-next-frame'),
  btnFitMode: document.getElementById('btn-fit-mode'),
  fitLabel: document.getElementById('fit-label'),
  btnAudio: document.getElementById('btn-audio'),
  audioOff: document.getElementById('audio-off'),
  audioOn: document.getElementById('audio-on'),
  btnFullscreen: document.getElementById('btn-fullscreen'),
  btnShortcuts: document.getElementById('btn-shortcuts'),
  btnToggleHud: document.getElementById('btn-toggle-hud'),
  btnReplay: document.getElementById('btn-replay'),
  
  shortcutsModal: document.getElementById('shortcuts-modal'),
  btnCloseModal: document.getElementById('btn-close-modal')
};

const ctx = el.canvas.getContext('2d');

// Audio Synthesizer for UI sound effects
let audioCtx = null;
function playUiTick(pitch = 600) {
  if (!state.audioEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } catch (e) {
    // Ignore audio errors
  }
}

// --------------------------------------------------------------------------
// 1. PRELOADER & ASSET LOADING
// --------------------------------------------------------------------------

function preloadFrames() {
  const circleCircumference = 276.46; // 2 * Math.PI * 44

  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = FRAME_PATH(i);
    
    img.onload = () => {
      state.loadedCount++;
      state.images[i - 1] = img;
      
      const percent = Math.floor((state.loadedCount / TOTAL_FRAMES) * 100);
      const offset = circleCircumference - (percent / 100) * circleCircumference;
      
      el.preloadCircle.style.strokeDashoffset = offset;
      el.preloadPercent.textContent = `${percent}%`;
      el.preloadBar.style.width = `${percent}%`;
      el.preloadCount.textContent = `${state.loadedCount} / ${TOTAL_FRAMES} Frames Loaded`;
      
      if (state.loadedCount === TOTAL_FRAMES) {
        onPreloadComplete();
      }
    };
    
    img.onerror = () => {
      state.loadedCount++;
      if (state.loadedCount === TOTAL_FRAMES) {
        onPreloadComplete();
      }
    };
  }
}

function onPreloadComplete() {
  el.startBtn.classList.remove('hidden');
  el.startBtn.addEventListener('click', startExperience);
  
  // Auto start if user clicks anywhere or presses key
  const autoStart = () => {
    startExperience();
    window.removeEventListener('click', autoStart);
  };
  setTimeout(() => {
    if (!el.preloader.classList.contains('fade-out')) {
      startExperience();
    }
  }, 1200);
}

function startExperience() {
  el.preloader.classList.add('fade-out');
  resizeCanvas();
  render();
  requestAnimationFrame(gameLoop);
}

// --------------------------------------------------------------------------
// 2. CANVAS & RESIZE HANDLER
// --------------------------------------------------------------------------

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  
  el.canvas.width = width * dpr;
  el.canvas.height = height * dpr;
  el.canvas.style.width = `${width}px`;
  el.canvas.style.height = `${height}px`;
  
  ctx.scale(dpr, dpr);
  drawFrame(Math.round(state.currentFrame));
}

window.addEventListener('resize', resizeCanvas);

function drawFrame(index) {
  const img = state.images[index];
  if (!img || !img.complete) return;
  
  const width = window.innerWidth;
  const height = window.innerHeight;
  
  ctx.clearRect(0, 0, width, height);
  
  const imgWidth = img.naturalWidth || 1920;
  const imgHeight = img.naturalHeight || 1080;
  
  let renderW, renderH, offsetX, offsetY;
  const screenAspect = width / height;
  const imgAspect = imgWidth / imgHeight;
  
  if (state.fitMode === 'cover') {
    if (screenAspect > imgAspect) {
      renderW = width;
      renderH = width / imgAspect;
    } else {
      renderH = height;
      renderW = height * imgAspect;
    }
  } else {
    // contain mode
    if (screenAspect < imgAspect) {
      renderW = width;
      renderH = width / imgAspect;
    } else {
      renderH = height;
      renderW = height * imgAspect;
    }
  }
  
  offsetX = (width - renderW) / 2;
  offsetY = (height - renderH) / 2;
  
  ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
}

// --------------------------------------------------------------------------
// 3. MAIN GAME / RENDER LOOP
// --------------------------------------------------------------------------

let lastRenderedFrame = -1;

function updateScrollTarget() {
  const maxScroll = el.scrollContainer.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) return;
  
  const scrollRatio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  state.targetFrame = scrollRatio * (TOTAL_FRAMES - 1);
  
  // Update vertical fill indicator
  el.verticalFill.style.height = `${scrollRatio * 100}%`;
  
  // Update story cards active states
  const scrollPercent = scrollRatio * 100;
  el.cards.forEach(card => {
    const range = card.dataset.range.split('-').map(Number);
    if (scrollPercent >= range[0] && scrollPercent <= range[1]) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });
}

function gameLoop(now) {
  // Calculate FPS
  const delta = now - state.lastFrameTime;
  state.lastFrameTime = now;
  if (delta > 0) {
    state.fps = Math.round(1000 / delta);
    el.fpsCounter.textContent = `${state.fps} FPS`;
  }
  
  // Auto-play logic
  if (state.isPlaying) {
    const maxScroll = el.scrollContainer.scrollHeight - window.innerHeight;
    const step = 2 * state.playSpeed;
    if (window.scrollY + step >= maxScroll) {
      window.scrollTo({ top: 0 });
    } else {
      window.scrollBy(0, step);
    }
  }

  updateScrollTarget();
  
  // Lerp smoothing (Interpolate current frame towards target frame)
  const lerpFactor = 0.18;
  state.currentFrame += (state.targetFrame - state.currentFrame) * lerpFactor;
  
  const frameToDraw = Math.round(state.currentFrame);
  if (frameToDraw !== lastRenderedFrame) {
    drawFrame(frameToDraw);
    lastRenderedFrame = frameToDraw;
    updateHUD(frameToDraw);
    playUiTick(500 + frameToDraw * 2);
  }
  
  requestAnimationFrame(gameLoop);
}

window.addEventListener('scroll', updateScrollTarget, { passive: true });

// --------------------------------------------------------------------------
// 4. HUD & CONTROLS UPDATES
// --------------------------------------------------------------------------

function updateHUD(frameIndex) {
  const currentFormatted = String(frameIndex + 1).padStart(3, '0');
  el.hudFrameNum.textContent = currentFormatted;
  el.scrubberCurrent.textContent = `F: ${currentFormatted}`;
  
  const progressRatio = frameIndex / (TOTAL_FRAMES - 1);
  const progressPercent = progressRatio * 100;
  
  if (!state.isDraggingScrubber) {
    el.scrubberFill.style.width = `${progressPercent}%`;
    el.scrubberThumb.style.left = `${progressPercent}%`;
  }
}

// --------------------------------------------------------------------------
// 5. INTERACTIVE EVENTS & LISTENERS
// --------------------------------------------------------------------------

// Play / Pause Toggle
function togglePlayPause() {
  state.isPlaying = !state.isPlaying;
  if (state.isPlaying) {
    el.playIcon.classList.add('hidden');
    el.pauseIcon.classList.remove('hidden');
    playUiTick(800);
  } else {
    el.playIcon.classList.remove('hidden');
    el.pauseIcon.classList.add('hidden');
    playUiTick(400);
  }
}

el.btnPlayPause.addEventListener('click', togglePlayPause);

// Frame Navigation
function seekToFrame(frameIndex) {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIndex));
  const maxScroll = el.scrollContainer.scrollHeight - window.innerHeight;
  const targetScrollY = (clamped / (TOTAL_FRAMES - 1)) * maxScroll;
  window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
}

el.btnPrevFrame.addEventListener('click', () => seekToFrame(Math.round(state.targetFrame) - 1));
el.btnNextFrame.addEventListener('click', () => seekToFrame(Math.round(state.targetFrame) + 1));
if (el.btnReplay) {
  el.btnReplay.addEventListener('click', () => seekToFrame(0));
}

// Speed Selector Buttons
document.querySelectorAll('.speed-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    state.playSpeed = parseFloat(e.target.dataset.speed);
    playUiTick(700);
  });
});

// Object Fit Toggle
el.btnFitMode.addEventListener('click', () => {
  state.fitMode = state.fitMode === 'cover' ? 'contain' : 'cover';
  el.fitLabel.textContent = state.fitMode.toUpperCase();
  drawFrame(Math.round(state.currentFrame));
  playUiTick(650);
});

// Audio Toggle
el.btnAudio.addEventListener('click', () => {
  state.audioEnabled = !state.audioEnabled;
  if (state.audioEnabled) {
    el.audioOff.classList.add('hidden');
    el.audioOn.classList.remove('hidden');
    playUiTick(900);
  } else {
    el.audioOff.classList.remove('hidden');
    el.audioOn.classList.add('hidden');
  }
});

// Fullscreen Toggle
el.btnFullscreen.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
  playUiTick(600);
});

// Clean Mode / Toggle HUD
function toggleHUD() {
  state.hudVisible = !state.hudVisible;
  if (state.hudVisible) {
    el.navbar.classList.remove('hud-hidden');
    el.hudDock.classList.remove('hud-hidden');
    el.btnToggleHud.classList.add('active');
  } else {
    el.navbar.classList.add('hud-hidden');
    el.hudDock.classList.add('hud-hidden');
    el.btnToggleHud.classList.remove('active');
  }
  playUiTick(550);
}

el.btnToggleHud.addEventListener('click', toggleHUD);

// Shortcuts Modal
el.btnShortcuts.addEventListener('click', () => {
  el.shortcutsModal.classList.remove('hidden');
});
el.btnCloseModal.addEventListener('click', () => {
  el.shortcutsModal.classList.add('hidden');
});
el.shortcutsModal.addEventListener('click', (e) => {
  if (e.target === el.shortcutsModal) {
    el.shortcutsModal.classList.add('hidden');
  }
});

// Timeline Scrubber Dragging / Clicking
function handleScrubberMove(e) {
  const rect = el.scrubberTrack.getBoundingClientRect();
  const clickX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
  const ratio = clickX / rect.width;
  
  el.scrubberFill.style.width = `${ratio * 100}%`;
  el.scrubberThumb.style.left = `${ratio * 100}%`;
  
  const targetFrame = Math.round(ratio * (TOTAL_FRAMES - 1));
  const maxScroll = el.scrollContainer.scrollHeight - window.innerHeight;
  window.scrollTo({ top: (targetFrame / (TOTAL_FRAMES - 1)) * maxScroll });
}

el.scrubberTrack.addEventListener('mousedown', (e) => {
  state.isDraggingScrubber = true;
  handleScrubberMove(e);
  
  const onMouseMove = (moveEvt) => {
    if (state.isDraggingScrubber) handleScrubberMove(moveEvt);
  };
  const onMouseUp = () => {
    state.isDraggingScrubber = false;
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);
  };
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
});

// Keyboard Shortcuts Listener
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  
  switch (e.code) {
    case 'Space':
      e.preventDefault();
      togglePlayPause();
      break;
    case 'ArrowLeft':
      e.preventDefault();
      seekToFrame(Math.round(state.targetFrame) - (e.shiftKey ? 10 : 1));
      break;
    case 'ArrowRight':
      e.preventDefault();
      seekToFrame(Math.round(state.targetFrame) + (e.shiftKey ? 10 : 1));
      break;
    case 'KeyF':
      el.btnFullscreen.click();
      break;
    case 'KeyC':
      el.btnFitMode.click();
      break;
    case 'KeyH':
      toggleHUD();
      break;
    case 'Home':
      seekToFrame(0);
      break;
    case 'End':
      seekToFrame(TOTAL_FRAMES - 1);
      break;
    case 'Slash':
      if (e.shiftKey) { // '?' key
        el.shortcutsModal.classList.toggle('hidden');
      }
      break;
  }
});

// Start Preloading on Page Load
preloadFrames();
