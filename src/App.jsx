import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const colors = {
  bg: "#050A0F",
  surface: "#0A1520",
  surfaceAlt: "#0D1C2E",
  border: "#112240",
  borderBright: "#1A3A6B",
  cyan: "#00E5FF",
  cyanDim: "#0097A7",
  cyanGlow: "rgba(0,229,255,0.15)",
  green: "#00FF88",
  greenDim: "#00C853",
  amber: "#FFB300",
  text: "#E8F4FD",
  textMuted: "#5A8A9F",
  textDim: "#2A5A7A",
};

// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&family=Exo+2:ital,wght@0,100..900;1,100..900&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background: ${colors.bg};
      color: ${colors.text};
      font-family: 'Exo 2', sans-serif;
      overflow-x: hidden;
      cursor: none;
    }

    * { scrollbar-width: thin; scrollbar-color: ${colors.cyanDim} ${colors.surface}; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: ${colors.surface}; }
    ::-webkit-scrollbar-thumb { background: ${colors.cyanDim}; border-radius: 2px; }

    .font-display { font-family: 'Rajdhani', sans-serif; }
    .font-mono { font-family: 'Share Tech Mono', monospace; }

    @keyframes scanline {
      0% { transform: translateY(-100%); }
      100% { transform: translateY(100vh); }
    }
    @keyframes pulse-glow {
      0%, 100% { box-shadow: 0 0 10px ${colors.cyanGlow}; }
      50% { box-shadow: 0 0 30px rgba(0,229,255,0.4), 0 0 60px rgba(0,229,255,0.15); }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; } 50% { opacity: 0; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-8px); }
    }
    @keyframes spin-slow {
      from { transform: rotate(0deg); } to { transform: rotate(360deg); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(24px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slide-in-right {
      from { opacity: 0; transform: translateX(20px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes grid-move {
      0% { background-position: 0 0; }
      100% { background-position: 40px 40px; }
    }
    @keyframes data-stream {
      0% { transform: translateY(0); opacity: 1; }
      100% { transform: translateY(-40px); opacity: 0; }
    }
    @keyframes ping-slow {
      0% { transform: scale(1); opacity: 0.8; }
      100% { transform: scale(2.5); opacity: 0; }
    }

    .animate-fadeInUp { animation: fadeInUp 0.6s ease forwards; }
    .animate-float { animation: float 3s ease-in-out infinite; }
    .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
    .animate-blink { animation: blink 1s step-end infinite; }
    .animate-spin-slow { animation: spin-slow 8s linear infinite; }

    .shimmer-text {
      background: linear-gradient(90deg, ${colors.cyan} 0%, #fff 40%, ${colors.cyan} 60%, #fff 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shimmer 3s linear infinite;
    }

    .grid-bg {
      background-image:
        linear-gradient(rgba(0,229,255,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,229,255,0.04) 1px, transparent 1px);
      background-size: 40px 40px;
      animation: grid-move 8s linear infinite;
    }

    .glass {
      background: rgba(10,21,32,0.7);
      backdrop-filter: blur(12px);
      border: 1px solid ${colors.border};
    }

    .neon-border {
      border: 1px solid ${colors.cyan};
      box-shadow: 0 0 8px rgba(0,229,255,0.3), inset 0 0 8px rgba(0,229,255,0.05);
    }

    .btn-primary {
      background: linear-gradient(135deg, ${colors.cyan}, ${colors.cyanDim});
      color: ${colors.bg};
      font-family: 'Rajdhani', sans-serif;
      font-weight: 700;
      font-size: 14px;
      letter-spacing: 2px;
      text-transform: uppercase;
      padding: 12px 32px;
      border: none;
      cursor: none;
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
      clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
    }
    .btn-primary::before {
      content: '';
      position: absolute;
      top: 0; left: -100%; width: 100%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      transition: left 0.4s;
    }
    .btn-primary:hover::before { left: 100%; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,229,255,0.4); }

    .btn-ghost {
      background: transparent;
      color: ${colors.cyan};
      font-family: 'Rajdhani', sans-serif;
      font-weight: 600;
      font-size: 14px;
      letter-spacing: 2px;
      text-transform: uppercase;
      padding: 11px 31px;
      border: 1px solid ${colors.cyan};
      cursor: none;
      transition: all 0.3s ease;
      clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
    }
    .btn-ghost:hover {
      background: ${colors.cyanGlow};
      box-shadow: 0 0 20px rgba(0,229,255,0.3);
      transform: translateY(-2px);
    }

    .card {
      background: ${colors.surface};
      border: 1px solid ${colors.border};
      transition: all 0.3s ease;
    }
    .card:hover {
      border-color: ${colors.cyanDim};
      box-shadow: 0 4px 32px rgba(0,229,255,0.1);
      transform: translateY(-2px);
    }

    .tag {
      font-family: 'Share Tech Mono', monospace;
      font-size: 11px;
      color: ${colors.cyan};
      background: rgba(0,229,255,0.08);
      border: 1px solid rgba(0,229,255,0.2);
      padding: 2px 10px;
      letter-spacing: 1px;
    }

    .custom-cursor {
      width: 12px; height: 12px;
      background: ${colors.cyan};
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
      transition: transform 0.1s ease;
      mix-blend-mode: screen;
    }
    .custom-cursor-ring {
      width: 32px; height: 32px;
      border: 1px solid rgba(0,229,255,0.5);
      border-radius: 50%;
      position: fixed;
      pointer-events: none;
      z-index: 9998;
      transition: all 0.15s ease;
    }

    .range-slider {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 4px;
      background: ${colors.border};
      outline: none;
      border-radius: 2px;
      cursor: none;
    }
    .range-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 16px; height: 16px;
      background: ${colors.cyan};
      clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
      cursor: none;
      box-shadow: 0 0 10px rgba(0,229,255,0.5);
    }
    .range-slider::-moz-range-thumb {
      width: 16px; height: 16px;
      background: ${colors.cyan};
      border: none;
      cursor: none;
    }

    .nav-link {
      font-family: 'Rajdhani', sans-serif;
      font-weight: 600;
      font-size: 13px;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: ${colors.textMuted};
      cursor: none;
      transition: color 0.2s;
      position: relative;
    }
    .nav-link:hover, .nav-link.active { color: ${colors.cyan}; }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -4px; left: 0;
      width: 0; height: 1px;
      background: ${colors.cyan};
      transition: width 0.3s;
    }
    .nav-link:hover::after, .nav-link.active::after { width: 100%; }

    .eye-iris {
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .video-scanline::after {
      content: '';
      position: absolute;
      inset: 0;
      background: repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(0,0,0,0.15) 2px,
        rgba(0,0,0,0.15) 4px
      );
      pointer-events: none;
    }

    .hexagon {
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    }

    .corner-bracket::before, .corner-bracket::after {
      content: '';
      position: absolute;
      width: 12px; height: 12px;
    }
    .corner-bracket::before {
      top: 0; left: 0;
      border-top: 2px solid ${colors.cyan};
      border-left: 2px solid ${colors.cyan};
    }
    .corner-bracket::after {
      bottom: 0; right: 0;
      border-bottom: 2px solid ${colors.cyan};
      border-right: 2px solid ${colors.cyan};
    }
  `}</style>
);

// ─── CUSTOM CURSOR ─────────────────────────────────────────────────────────────
const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX - 6 + "px";
        cursorRef.current.style.top = e.clientY - 6 + "px";
      }
      if (ringRef.current) {
        ringRef.current.style.left = e.clientX - 16 + "px";
        ringRef.current.style.top = e.clientY - 16 + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={ringRef} className="custom-cursor-ring" />
    </>
  );
};

// ─── NAVBAR ────────────────────────────────────────────────────────────────────
const Navbar = ({ page, setPage }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(5,10,15,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${colors.border}` : "1px solid transparent",
      transition: "all 0.4s ease",
      padding: "0 32px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <button onClick={() => setPage("landing")} style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 10, cursor: "none" }}>
          <EyeLogo size={28} />
          <span className="font-display" style={{ fontSize: 20, fontWeight: 700, color: colors.text, letterSpacing: 1 }}>
            AI <span style={{ color: colors.cyan }}>Eye</span> Fixer
          </span>
        </button>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {[["landing", "Home"], ["demo", "Demo"], ["dashboard", "Dashboard"], ["about", "Technology"]].map(([p, label]) => (
            <button key={p} onClick={() => setPage(p)}
              className={`nav-link ${page === p ? "active" : ""}`}
              style={{ background: "none", border: "none" }}>
              {label}
            </button>
          ))}
        </div>

        <button className="btn-primary" onClick={() => setPage("demo")} style={{ fontSize: 12, padding: "10px 24px" }}>
          Try Demo
        </button>
      </div>
    </nav>
  );
};

// ─── EYE LOGO SVG ──────────────────────────────────────────────────────────────
const EyeLogo = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <ellipse cx="16" cy="16" rx="15" ry="10" stroke={colors.cyan} strokeWidth="1.5" />
    <circle cx="16" cy="16" r="5" fill={colors.cyan} opacity="0.15" />
    <circle cx="16" cy="16" r="5" stroke={colors.cyan} strokeWidth="1.5" />
    <circle cx="16" cy="16" r="2" fill={colors.cyan} />
    <circle cx="17.5" cy="14.5" r="0.8" fill="white" opacity="0.8" />
    <line x1="1" y1="16" x2="5" y2="16" stroke={colors.cyan} strokeWidth="1" opacity="0.5" />
    <line x1="27" y1="16" x2="31" y2="16" stroke={colors.cyan} strokeWidth="1" opacity="0.5" />
  </svg>
);

// ─── ANIMATED EYE ─────────────────────────────────────────────────────────────
const AnimatedEye = ({ corrected = false, size = 120 }) => {
  const [irisPos, setIrisPos] = useState({ x: 0, y: 8 });
  useEffect(() => {
    const target = corrected ? { x: 0, y: 0 } : { x: 2, y: 8 };
    const timer = setInterval(() => {
      setIrisPos(prev => ({
        x: prev.x + (target.x - prev.x) * 0.1,
        y: prev.y + (target.y - prev.y) * 0.1,
      }));
    }, 50);
    return () => clearInterval(timer);
  }, [corrected]);

  const cx = size / 2 + irisPos.x;
  const cy = size / 2 + irisPos.y;

  return (
    <svg width={size} height={size * 0.6} viewBox={`0 0 ${size} ${size * 0.6}`} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={`iris-${corrected}`} cx="40%" cy="35%">
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#0097A7" />
          <stop offset="100%" stopColor="#001F3A" />
        </radialGradient>
        <radialGradient id={`pupil-${corrected}`} cx="35%" cy="35%">
          <stop offset="0%" stopColor="#1A3A6B" />
          <stop offset="100%" stopColor="#000810" />
        </radialGradient>
        <clipPath id={`eye-clip-${corrected}`}>
          <ellipse cx={size / 2} cy={size * 0.3} rx={size * 0.45} ry={size * 0.22} />
        </clipPath>
      </defs>
      {/* Eye white */}
      <ellipse cx={size / 2} cy={size * 0.3} rx={size * 0.45} ry={size * 0.22}
        fill="#0A1520" stroke={colors.cyan} strokeWidth="1.5" />
      {/* Iris */}
      <g clipPath={`url(#eye-clip-${corrected})`} className="eye-iris" style={{ transform: `translate(${irisPos.x * 0.3}px, ${irisPos.y * 0.3}px)` }}>
        <circle cx={cx} cy={cy * 0.6} r={size * 0.14} fill={`url(#iris-${corrected})`} />
        <circle cx={cx} cy={cy * 0.6} r={size * 0.085} fill={`url(#pupil-${corrected})`} />
        <circle cx={cx - size * 0.03} cy={cy * 0.6 - size * 0.04} r={size * 0.025} fill="white" opacity="0.7" />
      </g>
      {/* Eyelid lines */}
      <ellipse cx={size / 2} cy={size * 0.3} rx={size * 0.45} ry={size * 0.22}
        fill="none" stroke={colors.cyan} strokeWidth="1.5" />
      {corrected && (
        <circle cx={size / 2} cy={size * 0.3} r={size * 0.47} fill="none"
          stroke={colors.cyan} strokeWidth="0.5" strokeDasharray="3,6" opacity="0.4" />
      )}
    </svg>
  );
};

// ─── STAT CARD ─────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, unit, color = colors.cyan, icon }) => (
  <div className="card corner-bracket" style={{ padding: "20px 24px", position: "relative", minWidth: 140 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
      {icon && <span style={{ color }}>{icon}</span>}
      <span className="font-mono" style={{ fontSize: 11, color: colors.textMuted, letterSpacing: 1 }}>{label}</span>
    </div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
      <span className="font-display" style={{ fontSize: 32, fontWeight: 700, color, lineHeight: 1 }}>{value}</span>
      <span className="font-mono" style={{ fontSize: 12, color: colors.textMuted }}>{unit}</span>
    </div>
  </div>
);

// ─── VIDEO MOCK ────────────────────────────────────────────────────────────────
const VideoMock = ({ label, corrected = false, active = true }) => {
  const [time, setTime] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTime(p => p + 1), 100);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ position: "relative", background: colors.surface, border: `1px solid ${corrected ? colors.cyan : colors.border}`, overflow: "hidden", borderRadius: 2 }}
      className={corrected ? "animate-pulse-glow" : ""}>
      {/* Simulated video frame */}
      <div style={{ paddingBottom: "56.25%", position: "relative", background: "linear-gradient(135deg, #060D18 0%, #0A1828 50%, #060D18 100%)" }}
        className="video-scanline">
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
          {/* Face silhouette */}
          <div style={{ position: "relative" }}>
            {/* Face outline */}
            <svg width="100" height="120" viewBox="0 0 100 120">
              <defs>
                <radialGradient id={`face-${label}`} cx="50%" cy="40%">
                  <stop offset="0%" stopColor="#1A3550" />
                  <stop offset="100%" stopColor="#0A1520" />
                </radialGradient>
              </defs>
              <ellipse cx="50" cy="55" rx="35" ry="45" fill={`url(#face-${label})`} stroke={colors.borderBright} strokeWidth="1" />
              {/* Facial landmarks dots */}
              {corrected && [...Array(12)].map((_, i) => {
                const angle = (i / 12) * Math.PI * 2;
                const r = 32 + Math.sin(i * 1.7) * 3;
                return <circle key={i} cx={50 + r * Math.cos(angle)} cy={55 + r * 0.85 * Math.sin(angle)}
                  r="1" fill={colors.cyan} opacity={0.4 + Math.sin(time * 0.3 + i) * 0.2} />;
              })}
              {/* Eyes */}
              <g transform={corrected ? "translate(0,0)" : "translate(0,5)"}>
                <AnimatedEye corrected={corrected} size={38} />
                <g transform="translate(52,0)">
                  <AnimatedEye corrected={corrected} size={38} />
                </g>
              </g>
              {/* Nose */}
              <path d="M45,70 Q50,80 55,70" stroke={colors.borderBright} strokeWidth="1" fill="none" opacity="0.5" />
              {/* Mouth */}
              <path d="M38,88 Q50,95 62,88" stroke={colors.borderBright} strokeWidth="1.5" fill="none" opacity="0.5" />
            </svg>
            {/* Face detection box */}
            {active && (
              <div style={{
                position: "absolute", inset: -8,
                border: `1px solid ${corrected ? colors.cyan : colors.amber}`,
                opacity: 0.6
              }}>
                {[["top","left"],["top","right"],["bottom","left"],["bottom","right"]].map(([v,h]) => (
                  <div key={`${v}${h}`} style={{
                    position: "absolute", [v]: -1, [h]: -1,
                    width: 10, height: 10,
                    borderTop: v === "top" ? `2px solid ${corrected ? colors.cyan : colors.amber}` : "none",
                    borderBottom: v === "bottom" ? `2px solid ${corrected ? colors.cyan : colors.amber}` : "none",
                    borderLeft: h === "left" ? `2px solid ${corrected ? colors.cyan : colors.amber}` : "none",
                    borderRight: h === "right" ? `2px solid ${corrected ? colors.cyan : colors.amber}` : "none",
                  }} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* HUD elements */}
        <div style={{ position: "absolute", top: 12, left: 12 }}>
          <div className="tag" style={{ fontSize: 10 }}>
            {corrected ? "▶ AI CORRECTED" : "▶ ORIGINAL"}
          </div>
        </div>
        <div style={{ position: "absolute", top: 12, right: 12, display: "flex", gap: 6, alignItems: "center" }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: active ? colors.green : colors.amber, boxShadow: `0 0 8px ${active ? colors.green : colors.amber}` }} />
          <span className="font-mono" style={{ fontSize: 10, color: colors.textMuted }}>LIVE</span>
        </div>
        <div style={{ position: "absolute", bottom: 12, left: 12, right: 12, display: "flex", justifyContent: "space-between" }}>
          <span className="font-mono" style={{ fontSize: 10, color: colors.textMuted }}>30 FPS</span>
          {corrected && <span className="font-mono" style={{ fontSize: 10, color: colors.cyan }}>EYE_CORRECTION: ACTIVE</span>}
          <span className="font-mono" style={{ fontSize: 10, color: colors.textMuted }}>1080p</span>
        </div>

        {/* Scan line animation */}
        {corrected && (
          <div style={{
            position: "absolute", left: 0, right: 0, height: 2,
            background: "linear-gradient(90deg, transparent, rgba(0,229,255,0.6), transparent)",
            animation: "scanline 2s linear infinite",
            top: 0,
          }} />
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: LANDING
// ═══════════════════════════════════════════════════════════════════════════════
const LandingPage = ({ setPage }) => {
  const [eyeCorrected, setEyeCorrected] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setEyeCorrected(p => !p), 2500);
    return () => clearInterval(t);
  }, []);

  const features = [
    { icon: "⚡", title: "Real-Time Processing", desc: "Sub-50ms latency powered by optimized GAN inference. No perceptible delay during video calls." },
    { icon: "🎯", title: "478-Point Landmark Map", desc: "MediaPipe FaceMesh detects and tracks 478 facial landmarks for precise eye direction analysis." },
    { icon: "🔒", title: "On-Device AI", desc: "All processing runs locally via WebRTC. No video data leaves your device." },
    { icon: "🎛", title: "Adaptive Strength", desc: "Fine-tune correction intensity from subtle to full correction to match your comfort level." },
    { icon: "🖥", title: "Any Platform", desc: "Works with Zoom, Meet, Teams, and any WebRTC-based video conferencing platform." },
    { icon: "📊", title: "Live Analytics", desc: "Monitor FPS, latency, detection confidence, and correction metrics in real time." },
  ];

  const techStack = [
    { name: "Python", color: "#3776AB", desc: "Core backend" },
    { name: "OpenCV", color: "#5C3EE8", desc: "Frame processing" },
    { name: "MediaPipe", color: "#FF6B35", desc: "Face landmarks" },
    { name: "PyTorch", color: "#EE4C2C", desc: "GAN inference" },
    { name: "WebRTC", color: "#00E676", desc: "Stream protocol" },
    { name: "Socket.io", color: "#010101", desc: "Real-time bridge" },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 64 }}>
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.6 }} />

        {/* Radial glow */}
        <div style={{
          position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
          width: 600, height: 600,
          background: "radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px", position: "relative", zIndex: 1, width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            {/* Left */}
            <div style={{ animation: "fadeInUp 0.8s ease forwards" }}>
              <div className="tag" style={{ display: "inline-block", marginBottom: 20 }}>
                ◈ AI-POWERED VIDEO ENHANCEMENT
              </div>
              <h1 className="font-display" style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, marginBottom: 24, letterSpacing: -1 }}>
                <span style={{ color: colors.text }}>Perfect</span>{" "}
                <span className="shimmer-text">Eye Contact</span>
                <br />
                <span style={{ color: colors.text }}>In Every</span>{" "}
                <span style={{ color: colors.cyan }}>Video Call</span>
              </h1>
              <p style={{ fontSize: 18, color: colors.textMuted, lineHeight: 1.7, marginBottom: 36, maxWidth: 460 }}>
                AI Eye Contact Fixer uses real-time GAN-based correction to make you appear to look directly
                at your camera — even when you're reading notes or looking at the screen.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => setPage("demo")}>Try Demo Free</button>
                <button className="btn-ghost" onClick={() => setPage("about")}>How It Works</button>
              </div>
              <div style={{ display: "flex", gap: 32, marginTop: 40 }}>
                {[["<50ms", "Latency"], ["30fps", "Real-Time"], ["99.2%", "Accuracy"]].map(([v, l]) => (
                  <div key={l}>
                    <div className="font-display" style={{ fontSize: 28, fontWeight: 700, color: colors.cyan }}>{v}</div>
                    <div className="font-mono" style={{ fontSize: 11, color: colors.textMuted, letterSpacing: 1 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Hero Demo */}
            <div style={{ animation: "fadeInUp 0.8s 0.2s ease both" }}>
              <div style={{ position: "relative" }}>
                <div style={{
                  background: colors.surface,
                  border: `1px solid ${colors.border}`,
                  padding: 24,
                  position: "relative"
                }}>
                  {/* Corner decorations */}
                  <div style={{ position: "absolute", top: 0, left: 0, width: 20, height: 20, borderTop: `2px solid ${colors.cyan}`, borderLeft: `2px solid ${colors.cyan}` }} />
                  <div style={{ position: "absolute", bottom: 0, right: 0, width: 20, height: 20, borderBottom: `2px solid ${colors.cyan}`, borderRight: `2px solid ${colors.cyan}` }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <span className="font-mono" style={{ fontSize: 11, color: colors.textMuted }}>LIVE_PREVIEW.stream</span>
                    <div style={{ display: "flex", gap: 6 }}>
                      {["#FF5F57","#FFBD2E","#28CA41"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <div className="font-mono" style={{ fontSize: 10, color: colors.textMuted, marginBottom: 8, letterSpacing: 1 }}>◈ ORIGINAL</div>
                      <VideoMock label="original" corrected={false} />
                    </div>
                    <div>
                      <div className="font-mono" style={{ fontSize: 10, color: colors.cyan, marginBottom: 8, letterSpacing: 1 }}>◈ AI CORRECTED</div>
                      <VideoMock label="corrected" corrected={true} />
                    </div>
                  </div>

                  <div style={{ marginTop: 16, display: "flex", gap: 8, justifyContent: "center" }}>
                    {[
                      { label: "FPS", val: "30", color: colors.green },
                      { label: "LATENCY", val: "42ms", color: colors.cyan },
                      { label: "CONFIDENCE", val: "99%", color: colors.amber },
                    ].map(s => (
                      <div key={s.label} style={{
                        flex: 1, background: colors.bg, border: `1px solid ${colors.border}`,
                        padding: "8px 12px", textAlign: "center"
                      }}>
                        <div className="font-display" style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.val}</div>
                        <div className="font-mono" style={{ fontSize: 9, color: colors.textMuted, letterSpacing: 1 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "100px 32px", position: "relative" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="tag" style={{ display: "inline-block", marginBottom: 16 }}>◈ CAPABILITIES</div>
            <h2 className="font-display" style={{ fontSize: 48, fontWeight: 700, color: colors.text }}>
              Built for <span style={{ color: colors.cyan }}>Real-World</span> Calls
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {features.map((f, i) => (
              <div key={i} className="card" style={{ padding: "28px 24px", animationDelay: `${i * 0.1}s` }}>
                <div style={{ fontSize: 28, marginBottom: 14 }}>{f.icon}</div>
                <h3 className="font-display" style={{ fontSize: 20, fontWeight: 600, color: colors.text, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: colors.textMuted, lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: "80px 32px", background: colors.surface, borderTop: `1px solid ${colors.border}`, borderBottom: `1px solid ${colors.border}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="tag" style={{ display: "inline-block", marginBottom: 16 }}>◈ AI PIPELINE</div>
            <h2 className="font-display" style={{ fontSize: 48, fontWeight: 700 }}>How It <span style={{ color: colors.cyan }}>Works</span></h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 0, overflowX: "auto", paddingBottom: 16 }}>
            {[
              { step: "01", icon: "📷", title: "Camera Input", desc: "WebRTC captures raw video frames at 30fps" },
              { step: "02", icon: "🔍", title: "Face Detection", desc: "MediaPipe maps 478 landmark points" },
              { step: "03", icon: "👁", title: "Eye Analysis", desc: "ML model computes gaze vector deviation" },
              { step: "04", icon: "🧠", title: "GAN Correction", desc: "PyTorch GAN synthesizes corrected eyes" },
              { step: "05", icon: "📡", title: "Stream Output", desc: "Corrected frames piped back via Socket.io" },
            ].map((s, i, arr) => (
              <div key={i} style={{ display: "flex", alignItems: "center", flex: "1 1 180px" }}>
                <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, padding: "24px 20px", flex: 1, position: "relative", minWidth: 140 }}>
                  <div className="font-mono" style={{ fontSize: 11, color: colors.cyanDim, marginBottom: 8 }}>{s.step}</div>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                  <div className="font-display" style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.5 }}>{s.desc}</div>
                </div>
                {i < arr.length - 1 && (
                  <div style={{ width: 32, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <div style={{ width: 20, height: 1, background: colors.cyanDim }} />
                    <div style={{ borderTop: "5px solid transparent", borderBottom: "5px solid transparent", borderLeft: `6px solid ${colors.cyanDim}` }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ padding: "80px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="tag" style={{ display: "inline-block", marginBottom: 16 }}>◈ TECHNOLOGY STACK</div>
            <h2 className="font-display" style={{ fontSize: 40, fontWeight: 700 }}>Built on <span style={{ color: colors.cyan }}>Best-in-Class</span> Tools</h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            {techStack.map((t, i) => (
              <div key={i} className="card" style={{ padding: "20px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, minWidth: 140 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: t.color + "33", border: `1px solid ${t.color}66`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span className="font-mono" style={{ fontSize: 11, color: t.color, fontWeight: 700 }}>{t.name.slice(0,3).toUpperCase()}</span>
                </div>
                <div className="font-display" style={{ fontSize: 16, fontWeight: 600 }}>{t.name}</div>
                <div className="font-mono" style={{ fontSize: 11, color: colors.textMuted }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 32px", textAlign: "center", position: "relative" }}>
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at center, rgba(0,229,255,0.06) 0%, transparent 70%)`,
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 className="font-display" style={{ fontSize: 56, fontWeight: 700, marginBottom: 20 }}>
            Start <span style={{ color: colors.cyan }}>Connecting</span> Better
          </h2>
          <p style={{ fontSize: 18, color: colors.textMuted, marginBottom: 40, maxWidth: 500, margin: "0 auto 40px" }}>
            Try the live demo — no install required.
          </p>
          <button className="btn-primary" onClick={() => setPage("demo")} style={{ fontSize: 14, padding: "16px 48px" }}>
            Launch Demo
          </button>
        </div>
      </section>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: DEMO
// ═══════════════════════════════════════════════════════════════════════════════
const DemoPage = () => {
  const [correctionOn, setCorrectionOn] = useState(false);
  const [fps] = useState(30);
  const [latency, setLatency] = useState(42);
  const [confidence] = useState(99.2);
  const [log, setLog] = useState([
    "[00:00:01] System initialized",
    "[00:00:01] MediaPipe FaceMesh loaded",
    "[00:00:02] WebRTC stream established",
    "[00:00:02] GAN model loaded (GPU)",
  ]);

  useEffect(() => {
    const t = setInterval(() => {
      setLatency(38 + Math.round(Math.random() * 18));
      if (correctionOn) {
        setLog(prev => [...prev.slice(-8), `[${new Date().toLocaleTimeString()}] Eye correction applied — Δgaze: ${(Math.random() * 8 + 2).toFixed(1)}°`]);
      }
    }, 800);
    return () => clearInterval(t);
  }, [correctionOn]);

  return (
    <div style={{ paddingTop: 80, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div className="tag" style={{ display: "inline-block", marginBottom: 12 }}>◈ INTERACTIVE DEMO</div>
          <h1 className="font-display" style={{ fontSize: 40, fontWeight: 700 }}>Live Demo <span style={{ color: colors.cyan }}>Preview</span></h1>
          <p style={{ color: colors.textMuted, marginTop: 8 }}>Toggle eye contact correction to see the AI in action</p>
        </div>

        {/* Main toggle + stats bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 32, flexWrap: "wrap" }}>
          {/* Big toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button
              onClick={() => setCorrectionOn(p => !p)}
              style={{
                position: "relative", width: 80, height: 40, border: "none",
                background: correctionOn ? colors.cyan : colors.border,
                transition: "background 0.3s",
                cursor: "none",
                boxShadow: correctionOn ? `0 0 20px rgba(0,229,255,0.5)` : "none",
                clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)",
              }}>
              <div style={{
                position: "absolute", top: 6, left: correctionOn ? 42 : 6,
                width: 28, height: 28, background: correctionOn ? colors.bg : colors.textDim,
                transition: "left 0.3s",
                clipPath: "polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)",
              }} />
            </button>
            <div>
              <div className="font-display" style={{ fontSize: 18, fontWeight: 700, color: correctionOn ? colors.cyan : colors.textMuted }}>
                Eye Contact Correction {correctionOn ? "ON" : "OFF"}
              </div>
              <div className="font-mono" style={{ fontSize: 11, color: colors.textMuted }}>
                {correctionOn ? "GAN model active — real-time correction running" : "Click to enable AI correction"}
              </div>
            </div>
          </div>

          <div style={{ marginLeft: "auto", display: "flex", gap: 16 }}>
            <StatCard label="FPS" value={fps} unit="fps" color={colors.green} />
            <StatCard label="LATENCY" value={latency} unit="ms" color={latency < 50 ? colors.cyan : colors.amber} />
            <StatCard label="CONFIDENCE" value={`${confidence}%`} unit="" color={colors.green} />
          </div>
        </div>

        {/* Split video */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span className="font-display" style={{ fontSize: 16, fontWeight: 600, color: colors.textMuted }}>Original Stream</span>
              <span className="tag">RAW INPUT</span>
            </div>
            <VideoMock label="demo-orig" corrected={false} />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span className="font-display" style={{ fontSize: 16, fontWeight: 600, color: correctionOn ? colors.cyan : colors.textMuted }}>
                AI Corrected Output
              </span>
              <span className="tag" style={{ color: correctionOn ? colors.cyan : colors.textMuted, borderColor: correctionOn ? "rgba(0,229,255,0.3)" : undefined }}>
                {correctionOn ? "ACTIVE" : "STANDBY"}
              </span>
            </div>
            <VideoMock label="demo-corrected" corrected={correctionOn} />
          </div>
        </div>

        {/* Log */}
        <div style={{ background: colors.surface, border: `1px solid ${colors.border}`, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <span className="font-mono" style={{ fontSize: 12, color: colors.cyan, letterSpacing: 1 }}>◈ SYSTEM LOG</span>
            <span className="font-mono" style={{ fontSize: 10, color: colors.textMuted }}>LIVE</span>
          </div>
          <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 12, color: colors.textMuted, lineHeight: 1.8, maxHeight: 160, overflowY: "auto" }}>
            {log.map((l, i) => (
              <div key={i} style={{ color: i === log.length - 1 ? colors.cyan : colors.textMuted }}>{l}</div>
            ))}
            <span className="animate-blink" style={{ color: colors.cyan }}>█</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════════
const DashboardPage = () => {
  const [settings, setSettings] = useState({ correction: 75, sensitivity: 60, quality: 85 });
  const [aiStatus, setAiStatus] = useState({ fps: 30, latency: 42, accuracy: 99.2, faces: 1 });

  useEffect(() => {
    const t = setInterval(() => {
      setAiStatus({
        fps: 28 + Math.round(Math.random() * 4),
        latency: 38 + Math.round(Math.random() * 18),
        accuracy: +(98.5 + Math.random() * 1.4).toFixed(1),
        faces: Math.random() > 0.1 ? 1 : 0,
      });
    }, 1200);
    return () => clearInterval(t);
  }, []);

  const SliderRow = ({ label, key, value, onChange }) => (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span className="font-display" style={{ fontSize: 15, fontWeight: 600 }}>{label}</span>
        <span className="font-mono" style={{ fontSize: 14, color: colors.cyan }}>{value}%</span>
      </div>
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", top: "50%", left: 0, transform: "translateY(-50%)", width: `${value}%`, height: 4, background: `linear-gradient(90deg, ${colors.cyanDim}, ${colors.cyan})`, borderRadius: 2, pointerEvents: "none" }} />
        <input type="range" className="range-slider" min="0" max="100" value={value}
          onChange={e => onChange(+e.target.value)} style={{ position: "relative", zIndex: 1, background: "transparent" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span className="font-mono" style={{ fontSize: 10, color: colors.textDim }}>0</span>
        <span className="font-mono" style={{ fontSize: 10, color: colors.textDim }}>100</span>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: 80, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>
        <div style={{ marginBottom: 36 }}>
          <div className="tag" style={{ display: "inline-block", marginBottom: 12 }}>◈ CONTROL CENTER</div>
          <h1 className="font-display" style={{ fontSize: 40, fontWeight: 700 }}>Dashboard</h1>
        </div>

        {/* Analytics Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
          {[
            { label: "FRAME RATE", value: aiStatus.fps, unit: "fps", color: colors.green },
            { label: "LATENCY", value: aiStatus.latency, unit: "ms", color: aiStatus.latency < 50 ? colors.cyan : colors.amber },
            { label: "DETECTION", value: `${aiStatus.accuracy}%`, unit: "", color: colors.green },
            { label: "FACES", value: aiStatus.faces, unit: "detected", color: aiStatus.faces ? colors.cyan : colors.amber },
          ].map(s => <StatCard key={s.label} {...s} />)}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* Settings */}
          <div style={{ background: colors.surface, border: `1px solid ${colors.border}`, padding: "28px 28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
              <EyeLogo size={20} />
              <span className="font-display" style={{ fontSize: 20, fontWeight: 700 }}>AI Settings</span>
            </div>

            <SliderRow label="Eye Correction Strength" value={settings.correction}
              onChange={v => setSettings(p => ({ ...p, correction: v }))} />
            <SliderRow label="Face Tracking Sensitivity" value={settings.sensitivity}
              onChange={v => setSettings(p => ({ ...p, sensitivity: v }))} />
            <SliderRow label="Video Quality" value={settings.quality}
              onChange={v => setSettings(p => ({ ...p, quality: v }))} />

            <button className="btn-primary" style={{ width: "100%", marginTop: 8, justifyContent: "center" }}>
              Apply Settings
            </button>
          </div>

          {/* AI Status Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ background: colors.surface, border: `1px solid ${colors.border}`, padding: "24px 28px", flex: 1 }}>
              <span className="font-mono" style={{ fontSize: 12, color: colors.cyan, letterSpacing: 1 }}>◈ AI STATUS</span>
              <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { label: "GAN Model", status: "ACTIVE", color: colors.green },
                  { label: "MediaPipe FaceMesh", status: "RUNNING", color: colors.green },
                  { label: "WebRTC Stream", status: "CONNECTED", color: colors.cyan },
                  { label: "Socket.io Bridge", status: "ONLINE", color: colors.green },
                  { label: "GPU Acceleration", status: "ENABLED", color: colors.cyan },
                ].map(s => (
                  <div key={s.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 14, color: colors.textMuted }}>{s.label}</span>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, boxShadow: `0 0 6px ${s.color}` }} />
                      <span className="font-mono" style={{ fontSize: 11, color: s.color }}>{s.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live chart */}
            <div style={{ background: colors.surface, border: `1px solid ${colors.border}`, padding: "20px 24px" }}>
              <span className="font-mono" style={{ fontSize: 12, color: colors.cyan, letterSpacing: 1 }}>◈ LATENCY GRAPH</span>
              <MiniChart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MiniChart = () => {
  const [data, setData] = useState(() => Array.from({ length: 30 }, () => 38 + Math.random() * 20));
  useEffect(() => {
    const t = setInterval(() => setData(prev => [...prev.slice(1), 38 + Math.random() * 20]), 500);
    return () => clearInterval(t);
  }, []);
  const h = 60, w = 260;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min + 1)) * h}`).join(" ");
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ marginTop: 12, overflow: "visible" }}>
      <polyline fill="none" stroke={colors.cyan} strokeWidth="1.5" points={pts} />
      <polyline fill={`rgba(0,229,255,0.08)`} stroke="none"
        points={`0,${h} ${pts} ${w},${h}`} />
      <line x1="0" y1={h * 0.4} x2={w} y2={h * 0.4} stroke={colors.border} strokeWidth="1" strokeDasharray="4,4" />
    </svg>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: ABOUT / TECHNOLOGY
// ═══════════════════════════════════════════════════════════════════════════════
const AboutPage = () => {
  const pipeline = [
    { title: "Camera Capture", subtitle: "WebRTC getUserMedia()", icon: "📷", detail: "Captures raw 30fps video frames at up to 1080p. WebRTC provides browser-native access to the webcam with minimal latency overhead.", color: "#3B82F6" },
    { title: "Face Landmark Detection", subtitle: "MediaPipe FaceMesh", icon: "🔍", detail: "478 unique facial landmark points are detected per frame. Key landmarks around the eyes, iris, and surrounding geometry are extracted.", color: colors.amber },
    { title: "Gaze Vector Analysis", subtitle: "PyTorch Regression Model", icon: "👁", detail: "A lightweight regression model computes the 3D gaze vector from iris position relative to eye corners, determining the angle of deviation.", color: colors.cyan },
    { title: "GAN Eye Synthesis", subtitle: "Generative Adversarial Network", icon: "🧠", detail: "A GAN trained on paired eye images synthesizes photorealistic corrected eye regions, seamlessly blending with the original frame.", color: "#A855F7" },
    { title: "Frame Compositing", subtitle: "OpenCV Alpha Blending", icon: "🎞", detail: "The corrected eye regions are blended back into the original frame with Poisson blending for seamless, artifact-free results.", color: colors.green },
    { title: "Stream Output", subtitle: "Socket.io / WebRTC", icon: "📡", detail: "The corrected video stream is piped back via Socket.io to the virtual camera driver, appearing as a normal webcam to video apps.", color: "#F97316" },
  ];

  const techDetails = [
    { name: "Python 3.11", role: "Core backend orchestrator", detail: "Manages the AI pipeline, frame queue, model inference, and WebSocket server." },
    { name: "OpenCV 4.8", role: "Computer vision engine", detail: "Handles frame capture, color space conversions, landmark visualization, and alpha blending." },
    { name: "MediaPipe 0.10", role: "Real-time face analysis", detail: "Google's ML framework providing 478-point FaceMesh at 30fps on CPU/GPU." },
    { name: "PyTorch 2.1", role: "Deep learning inference", detail: "Runs the GAN generator network for photorealistic eye synthesis with CUDA acceleration." },
    { name: "WebRTC", role: "Browser video protocol", detail: "Provides low-latency peer-to-peer video streaming directly from the browser webcam." },
    { name: "Socket.io 4.6", role: "Real-time bridge", detail: "Bidirectional event communication between the Python backend and frontend for frame relay." },
  ];

  return (
    <div style={{ paddingTop: 80, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>
        <div style={{ marginBottom: 48 }}>
          <div className="tag" style={{ display: "inline-block", marginBottom: 12 }}>◈ TECHNICAL DEEP DIVE</div>
          <h1 className="font-display" style={{ fontSize: 48, fontWeight: 700 }}>
            The AI <span style={{ color: colors.cyan }}>Pipeline</span>
          </h1>
          <p style={{ color: colors.textMuted, fontSize: 17, marginTop: 12, maxWidth: 600, lineHeight: 1.6 }}>
            From raw webcam frames to corrected eye contact — a six-stage AI pipeline running in under 50ms.
          </p>
        </div>

        {/* Pipeline */}
        <div style={{ position: "relative", marginBottom: 72 }}>
          {/* Vertical line */}
          <div style={{ position: "absolute", left: 27, top: 40, bottom: 40, width: 1, background: `linear-gradient(to bottom, ${colors.cyan}, ${colors.cyanDim})`, opacity: 0.3 }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {pipeline.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 24, marginBottom: 0 }}>
                {/* Node */}
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{
                    width: 56, height: 56, background: colors.surface, border: `2px solid ${s.color}`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
                    boxShadow: `0 0 16px ${s.color}44`,
                    clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)"
                  }}>
                    {s.icon}
                  </div>
                  {i < pipeline.length - 1 && (
                    <div style={{ width: 1, flex: 1, background: colors.border, minHeight: 20 }} />
                  )}
                </div>
                {/* Content */}
                <div style={{ flex: 1, paddingTop: 8, paddingBottom: 24 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                    <h3 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.title}</h3>
                    <span className="tag" style={{ color: s.color, borderColor: s.color + "44" }}>{s.subtitle}</span>
                  </div>
                  <p style={{ color: colors.textMuted, fontSize: 14, lineHeight: 1.7, maxWidth: 600 }}>{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech details grid */}
        <div style={{ borderTop: `1px solid ${colors.border}`, paddingTop: 48 }}>
          <h2 className="font-display" style={{ fontSize: 36, fontWeight: 700, marginBottom: 32 }}>
            Technology <span style={{ color: colors.cyan }}>Stack</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {techDetails.map((t, i) => (
              <div key={i} className="card" style={{ padding: "24px 24px", display: "flex", gap: 20 }}>
                <div style={{
                  width: 48, height: 48, flexShrink: 0, background: colors.bg,
                  border: `1px solid ${colors.border}`, display: "flex", alignItems: "center", justifyContent: "center",
                  clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)"
                }}>
                  <span className="font-mono" style={{ fontSize: 10, color: colors.cyan, textAlign: "center" }}>
                    {t.name.split(" ")[0].slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <div>
                  <div className="font-display" style={{ fontSize: 17, fontWeight: 700, marginBottom: 2 }}>{t.name}</div>
                  <div className="font-mono" style={{ fontSize: 11, color: colors.cyan, marginBottom: 8 }}>{t.role}</div>
                  <div style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.6 }}>{t.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture diagram */}
        <div style={{ marginTop: 48, background: colors.surface, border: `1px solid ${colors.border}`, padding: 32 }}>
          <span className="font-mono" style={{ fontSize: 12, color: colors.cyan, letterSpacing: 1 }}>◈ SYSTEM ARCHITECTURE</span>
          <div style={{ marginTop: 24, fontFamily: "'Share Tech Mono', monospace", fontSize: 13, color: colors.textMuted, lineHeight: 2.2 }}>
            <div style={{ color: colors.cyan }}>┌─────────────────────────────────────────────┐</div>
            <div>│  <span style={{ color: colors.text }}>Browser (Frontend)</span>{"                          "}│</div>
            <div>│  WebRTC getUserMedia() → Frame Queue        │</div>
            <div>│  Socket.io Client ↔ Virtual Camera Output  │</div>
            <div style={{ color: colors.cyan }}>└────────────────┬───────────────────────────┘</div>
            <div style={{ color: colors.cyanDim }}>{"                 "}│ Socket.io (ws://)</div>
            <div style={{ color: colors.cyan }}>┌────────────────▼───────────────────────────┐</div>
            <div>│  <span style={{ color: colors.text }}>Python Backend</span>{"                              "}│</div>
            <div>│  Frame Receiver → MediaPipe FaceMesh       │</div>
            <div>│  → Gaze Analysis → PyTorch GAN Generator   │</div>
            <div>│  → OpenCV Blend → Encoded Frame Output     │</div>
            <div style={{ color: colors.cyan }}>└─────────────────────────────────────────────┘</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── FOOTER ────────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{ borderTop: `1px solid ${colors.border}`, padding: "32px", marginTop: 40 }}>
    <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <EyeLogo size={20} />
        <span className="font-display" style={{ color: colors.textMuted, fontSize: 14 }}>AI Eye Contact Fixer</span>
      </div>
      <div className="font-mono" style={{ fontSize: 11, color: colors.textDim }}>
        BUILT WITH Python · OpenCV · MediaPipe · PyTorch · WebRTC · Socket.io
      </div>
    </div>
  </footer>
);

// ─── APP ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");

  const pages = {
    landing: <LandingPage setPage={setPage} />,
    demo: <DemoPage />,
    dashboard: <DashboardPage />,
    about: <AboutPage />,
  };

  return (
    <>
      <GlobalStyles />
      <CustomCursor />
      <Navbar page={page} setPage={setPage} />
      <main>{pages[page]}</main>
      <Footer />
    </>
  );
}
