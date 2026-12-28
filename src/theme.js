export const COLORS = {
  bg: "#070A12",
  bgAlt: "#0B111F",
  surface: "rgba(255,255,255,0.045)",
  border: "rgba(255,255,255,0.09)",
  text: "#E8ECF6",
  textMuted: "#8B93A7",
  blue: "#5B8DEF",
  purple: "#9B6DFF",
  cyan: "#35E0C9",
};

export const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
  .sr-root { background: ${COLORS.bg}; color: ${COLORS.text}; font-family: 'Inter', sans-serif; position: relative; overflow-x: hidden; }
  .sr-root h1, .sr-root h2, .sr-root h3 { font-family: 'Space Grotesk', sans-serif; }
  .sr-mono { font-family: 'JetBrains Mono', monospace; }
  .sr-grad-text {
    background-image: linear-gradient(100deg, ${COLORS.blue}, ${COLORS.purple} 55%, ${COLORS.cyan});
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .sr-glass {
    background: ${COLORS.surface};
    border: 1px solid ${COLORS.border};
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }
  .sr-eyebrow {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    color: ${COLORS.cyan};
    display: inline-flex; align-items: center; gap: 8px;
  }
  .sr-eyebrow::before { content: ''; width: 6px; height: 6px; border-radius: 999px; background: ${COLORS.cyan}; box-shadow: 0 0 8px ${COLORS.cyan}; }
  .sr-btn-primary {
    background: linear-gradient(100deg, ${COLORS.blue}, ${COLORS.purple});
    color: white; font-weight: 600; border: none; cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
  }
  .sr-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px -10px rgba(91,141,239,0.55); filter: brightness(1.06); }
  .sr-btn-primary:focus-visible { outline: 2px solid ${COLORS.cyan}; outline-offset: 3px; }
  .sr-btn-ghost {
    background: transparent; color: ${COLORS.text}; border: 1px solid ${COLORS.border};
    font-weight: 500; cursor: pointer; transition: background 0.2s, border-color 0.2s;
  }
  .sr-btn-ghost:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.18); }
  .sr-card {
    background: ${COLORS.surface}; border: 1px solid ${COLORS.border}; border-radius: 16px;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }
  .sr-card:hover { transform: translateY(-4px); border-color: rgba(91,141,239,0.35); box-shadow: 0 16px 40px -20px rgba(91,141,239,0.35); }
  .sr-badge {
    display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px;
    font-size: 0.8rem; background: rgba(255,255,255,0.05); border: 1px solid ${COLORS.border}; color: ${COLORS.textMuted};
  }
  .sr-nav-link { color: ${COLORS.textMuted}; transition: color 0.2s; }
  .sr-nav-link:hover { color: ${COLORS.text}; }
  @keyframes sr-float { 0%, 100% { transform: translateY(0); opacity: 0.5; } 50% { transform: translateY(-18px); opacity: 0.9; } }
  @keyframes sr-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  .sr-particle { position: absolute; border-radius: 999px; background: ${COLORS.cyan}; animation: sr-float 8s ease-in-out infinite; }
  .sr-cursor { display: inline-block; width: 2px; height: 1em; background: ${COLORS.cyan}; margin-left: 4px; animation: sr-blink 1s step-start infinite; vertical-align: middle; }
  @media (prefers-reduced-motion: reduce) {
    .sr-particle { animation: none !important; }
    .sr-card, .sr-btn-primary, .sr-btn-ghost { transition: none !important; }
  }
  @media (max-width: 1100px) {
    .sr-projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
  }
  @media (max-width: 860px) {
    .sr-nav-desktop { display: none !important; }
    .sr-nav-mobile-toggle { display: block !important; }
    .sr-hero-grid { grid-template-columns: 1fr !important; }
    .sr-projects-grid { grid-template-columns: 1fr !important; }
    .sr-skills-grid { grid-template-columns: 1fr !important; }
    .sr-contact-grid { grid-template-columns: 1fr !important; }
    .sr-edu-row { flex-direction: column !important; }
  }
`;
