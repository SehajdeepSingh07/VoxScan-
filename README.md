# 🎙️ VoxScan — Scroll-Driven Frame Animation & AI Studio Interface

**VoxScan** is a modern, high-performance web experience combining an Apple-style **201-frame scroll-driven 3D animation engine** with a glassmorphic **VoxScan AI Studio Dashboard**.

---

## 🚀 Key Features

- 🎞️ **201-Frame Scroll Scrubbing**: Smooth bi-directionally synchronized animation ($001 \leftrightarrow 201$) driven directly by scroll position.
- ⚡ **60 FPS LERP Interpolation**: Powered by `requestAnimationFrame` with linear interpolation (`0.08` factor) for liquid, stutter-free frame motion.
- 📐 **Full-Screen COVER Aspect Canvas**: Uses high-DPI scaling (`devicePixelRatio`) and `Math.max()` cover logic to eliminate pillarboxing/letterboxing across any viewport resolution.
- 🔮 **Glassmorphic UI Overlay**: Translucent dashboard cards, sidebar, and headers (`backdrop-filter: blur()`) allowing the 3D microphone animation to render continuously as a global background layer.
- 📱 **Responsive 3-Column Grid**: Side-by-side equal-width feature cards (*Image to Text*, *Image to Audio*, *Text to Audio*) designed for desktop, tablet, and mobile viewports.

---

## 🛠️ Frameworks, Tools & Languages

### 🧰 Languages & Core Technologies
| Category | Technology | Version / Specification |
| :--- | :--- | :--- |
| **Language** | JavaScript (ES6+ / JSX) | ECMAScript 2023 |
| **Markup & Styling** | HTML5 / CSS3 | Modern CSS Glassmorphism & Custom Properties |
| **Graphics Engine** | HTML5 Canvas 2D API | Context2D with High-DPI Scale Transformation |

### ⚛️ Frameworks & Libraries
| Library / Tool | Description | Purpose |
| :--- | :--- | :--- |
| **[React 18](https://react.dev/)** | Frontend UI Framework | Component architecture & reactive state management |
| **[Vite 5](https://vitejs.dev/)** | Next-Generation Build Tool | Ultra-fast HMR dev server & optimized production bundling |
| **[Tailwind CSS](https://tailwindcss.com/)** | Utility-First CSS Framework | Responsive layout, dark theme tokens, and dynamic spacing |
| **[Lucide React](https://lucide.dev/)** | Vector Icon Library | Modern UI iconography |

### 🎨 Fonts & Icon Systems
- **Headings**: [Sora](https://fonts.google.com/specimen/Sora) (Google Fonts)
- **Body & Controls**: [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) (Google Fonts)
- **Code & Labels**: [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (Google Fonts)
- **System Icons**: [Material Symbols Outlined](https://fonts.google.com/icons)

---

## 📜 Available NPM Scripts

Inside the project directory, you can run the following scripts:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with local and network host support (`http://localhost:5173`) |
| `npm run build` | Compiles and bundles the production-ready assets into the `dist/` directory |
| `npm run preview` | Serves the production build locally for verification |

---

## 📁 Project Directory Structure

```text
c:\Users\Sehajdeep Singh\Downloads\ezgif-66dfb190cfe2b421-jpg/
├── public/
│   └── frames/                 # 201 sequential JPG frames (ezgif-frame-001.jpg -> 201.jpg)
├── src/
│   ├── App.jsx                 # Core React App (Canvas engine, scroll listener & studio UI)
│   ├── main.jsx                # React DOM entry point
│   └── style.css               # Global glassmorphic styles, custom scrollbar & canvas positioning
├── index.html                  # HTML5 entry with Google Fonts & extended Tailwind theme config
├── package.json                # Project dependencies and script scripts
├── vite.config.js              # Vite bundler configuration
└── .gitignore                  # Excluded git artifacts (node_modules, dist)
```

---

## ⚙️ Local Development Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/SehajdeepSingh07/VoxScan.git
   cd VoxScan
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Open Browser**:
   Navigate to `http://localhost:5173/` in your browser.

---

© 2024 **VoxScan AI**. Precision Media Transformation.
