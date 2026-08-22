import React, { useState, useEffect, useRef } from "react";
import {
  Github, Linkedin, Mail, ExternalLink, Menu, X, ChevronDown,
  Code2, Coffee, Binary, Cpu, Database, FileCode2, Palette, Braces,
  GitBranch, Brain, Sparkles, GraduationCap, Rocket, Compass, Trophy,
  Target, Award, Send, ArrowUpRight, Terminal, Download,
} from "lucide-react";

/* ============================================================
   SUJITHA R — PORTFOLIO
   Signature direction: a "build log" motif. Sujitha is a CS
   student who lives in a terminal, so every section eyebrow,
   status badge, and the Learning Journey section itself borrow
   the vocabulary of git logs / terminal output — grounded in
   the real subject rather than decorative.

   NOTE: this is one file for artifact-preview purposes. It is
   written as clearly separated components (Navbar, Hero, About,
   Skills, TechStack, Projects, Education, Certifications,
   LearningJourney, CodingProfiles, Achievements, Contact, Footer)
   so it can be split into /components/*.tsx files 1:1 later.

   PLACEHOLDERS TO REPLACE BEFORE GOING LIVE:
   - social links (GitHub / LinkedIn / LeetCode / email)
   - project GitHub repo links
   - certificate view links
   - resume file
   ============================================================ */

/* ---------------- design tokens ---------------- */
const COLORS = {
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

const GLOBAL_STYLES = `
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
    background: transparent; color: ${COLORS.text};
    border: 1px solid ${COLORS.border}; cursor: pointer;
    transition: border-color 0.2s ease, transform 0.2s ease, background 0.2s ease;
  }
  .sr-btn-ghost:hover { border-color: rgba(255,255,255,0.35); transform: translateY(-2px); background: rgba(255,255,255,0.04); }
  .sr-btn-ghost:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }
  .sr-btn-ghost:focus-visible { outline: 2px solid ${COLORS.cyan}; outline-offset: 3px; }

  .sr-card {
    background: ${COLORS.surface};
    border: 1px solid ${COLORS.border};
    border-radius: 18px;
    transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
  }
  .sr-card:hover { transform: translateY(-6px); border-color: rgba(91,141,239,0.4); box-shadow: 0 20px 45px -20px rgba(91,141,239,0.35); }

  .sr-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.78rem;
    padding: 6px 12px;
    border-radius: 999px;
    background: rgba(255,255,255,0.05);
    border: 1px solid ${COLORS.border};
    color: ${COLORS.text};
    display: inline-flex; align-items: center; gap: 8px;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
  }
  .sr-badge:hover { border-color: rgba(91,141,239,0.5); box-shadow: 0 0 16px -4px rgba(91,141,239,0.5); }

  .sr-nav-link { position: relative; color: ${COLORS.textMuted}; transition: color 0.2s ease; }
  .sr-nav-link:hover { color: ${COLORS.text}; }
  .sr-nav-link::after {
    content: ''; position: absolute; left: 0; bottom: -6px; height: 2px; width: 0%;
    background: linear-gradient(90deg, ${COLORS.blue}, ${COLORS.cyan});
    transition: width 0.25s ease;
  }
  .sr-nav-link:hover::after { width: 100%; }

  .sr-grid-bg {
    position: absolute; inset: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%);
  }

  .sr-blob { position: absolute; border-radius: 999px; filter: blur(90px); opacity: 0.35; pointer-events: none; }

  @keyframes sr-float { 0%, 100% { transform: translateY(0) translateX(0); } 50% { transform: translateY(-18px) translateX(10px); } }
  @keyframes sr-float-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-28px); } }
  @keyframes sr-pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
  @keyframes sr-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  @keyframes sr-spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  .sr-particle { position: absolute; border-radius: 999px; background: ${COLORS.cyan}; animation: sr-float 8s ease-in-out infinite; }
  .sr-cursor { display: inline-block; width: 2px; height: 1em; background: ${COLORS.cyan}; margin-left: 4px; animation: sr-blink 1s step-start infinite; vertical-align: middle; }

  .sr-scrollbar-hide::-webkit-scrollbar { display: none; }

  @media (prefers-reduced-motion: reduce) {
    .sr-particle, .sr-orbit { animation: none !important; }
    .sr-card, .sr-btn-primary, .sr-btn-ghost { transition: none !important; }
  }
`;

/* ---------------- data ---------------- */
const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = {
  github: "https://github.com/sujitha-r",
  linkedin: "https://linkedin.com/in/sujitha-r",
  leetcode: "https://leetcode.com/sujitha-r",
  email: "sujitha.r@example.com",
};

const SKILL_GROUPS = [
  {
    title: "Programming",
    skills: [
      { name: "Python", level: "Intermediate" },
      { name: "C", level: "Familiar" },
      { name: "C++", level: "Familiar" },
      { name: "Java", level: "Learning" },
      { name: "SQL", level: "Familiar" },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML", level: "Intermediate" },
      { name: "CSS", level: "Intermediate" },
      { name: "JavaScript", level: "Familiar" },
      { name: "Responsive Design", level: "Familiar" },
      { name: "Git & GitHub", level: "Familiar" },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "ML Fundamentals", level: "Learning" },
      { name: "Data Analysis", level: "Learning" },
      { name: "Data Preprocessing", level: "Learning" },
      { name: "Regression", level: "Learning" },
      { name: "Classification", level: "Learning" },
      { name: "Python for AI/ML", level: "Familiar" },
    ],
  },
  {
    title: "Computer Science",
    skills: [
      { name: "Data Structures", level: "Familiar" },
      { name: "OOP", level: "Familiar" },
      { name: "Database Fundamentals", level: "Learning" },
      { name: "Software Engineering", level: "Learning" },
      { name: "Operating Systems", level: "Learning" },
    ],
  },
];

const LEVEL_COLOR = { Learning: COLORS.cyan, Familiar: COLORS.blue, Intermediate: COLORS.purple };

const TECH_STACK = [
  { name: "Python", icon: Code2 },
  { name: "Java", icon: Coffee },
  { name: "C", icon: Binary },
  { name: "C++", icon: Cpu },
  { name: "SQL", icon: Database },
  { name: "HTML", icon: FileCode2 },
  { name: "CSS", icon: Palette },
  { name: "JavaScript", icon: Braces },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: Github },
  { name: "Machine Learning", icon: Brain },
  { name: "Artificial Intelligence", icon: Sparkles },
];

const PROJECTS = [
  {
    title: "Titanic Survival Prediction",
    description: "Analyzes the Titanic dataset and predicts passenger survival using relevant features and classification techniques.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    tags: ["AI/ML", "Python", "Data Science"],
    github: "#",
    demo: null,
  },
  {
    title: "House Price Prediction",
    description: "Predicts house prices based on relevant property features using regression techniques.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    tags: ["AI/ML", "Python", "Data Science"],
    github: "#",
    demo: null,
  },
  {
    title: "Job Salary Prediction",
    description: "A data-driven project analyzing job-related data and predicting salary trends based on relevant features.",
    tech: ["Python", "Pandas", "Data Analysis", "Machine Learning"],
    tags: ["AI/ML", "Python", "Data Science"],
    github: "#",
    demo: null,
  },
  {
    title: "New ML Project",
    description: "Placeholder slot for the next project — drop in a title, description, tech list, and links here.",
    tech: ["Python", "Machine Learning"],
    tags: ["AI/ML"],
    github: "#",
    demo: null,
    placeholder: true,
  },
];

const FILTERS = ["All", "Web", "AI/ML", "Python", "Data Science"];

const CERTIFICATIONS = [
  { name: "Data Structures in Python", org: "NPTEL", year: "2026", category: "Data Structures / Python", link: "#" },
  { name: "IT Foundation Course", org: "Apollo Computer Education", year: "2025", category: "IT Fundamentals", link: "#" },
];

const LEARNING_TRACKS = [
  { branch: "feature/web-development", items: ["HTML", "CSS", "JavaScript", "Responsive Design", "Modern Web Development"] },
  { branch: "feature/ai-ml", items: ["Python", "NumPy", "Pandas", "Data Analysis", "ML Algorithms"] },
  { branch: "feature/programming", items: ["Java", "Python", "Data Structures", "Problem Solving"] },
];

const ACHIEVEMENTS = [
  { icon: Trophy, label: "Hackathons", note: "First entry coming soon" },
  { icon: Code2, label: "Coding Challenges", note: "Tracking progress" },
  { icon: Award, label: "Certifications", note: "2 completed" },
  { icon: Rocket, label: "Projects", note: "4 shipped" },
  { icon: Target, label: "Learning Milestones", note: "In progress" },
];

/* ---------------- helpers ---------------- */
function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, delay = 0, className = "", style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children }) {
  return <div className="sr-eyebrow">{children}</div>;
}

function SectionShell({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} style={{ padding: "min(11vw, 120px) 24px", position: "relative" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 700, marginTop: 14, marginBottom: subtitle ? 12 : 40, letterSpacing: "-0.01em" }}>
            {title}
          </h2>
          {subtitle && (
            <p style={{ color: COLORS.textMuted, maxWidth: 640, fontSize: "1.02rem", lineHeight: 1.7, marginBottom: 44 }}>
              {subtitle}
            </p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/* ---------------- background fx ---------------- */
function BackgroundFX() {
  const particles = [
    { top: "12%", left: "8%", size: 4, delay: "0s" },
    { top: "22%", left: "82%", size: 3, delay: "1.2s" },
    { top: "48%", left: "18%", size: 5, delay: "2.1s" },
    { top: "65%", left: "70%", size: 3, delay: "0.6s" },
    { top: "80%", left: "30%", size: 4, delay: "1.8s" },
    { top: "35%", left: "50%", size: 3, delay: "2.6s" },
  ];
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
      <div className="sr-blob" style={{ width: 480, height: 480, top: "-10%", left: "-8%", background: COLORS.blue }} />
      <div className="sr-blob" style={{ width: 460, height: 460, top: "20%", right: "-12%", background: COLORS.purple }} />
      <div className="sr-blob" style={{ width: 380, height: 380, bottom: "-10%", left: "30%", background: COLORS.cyan, opacity: 0.22 }} />
      <div className="sr-grid-bg" />
      {particles.map((p, i) => (
        <span
          key={i}
          className="sr-particle"
          style={{ top: p.top, left: p.left, width: p.size, height: p.size, animationDelay: p.delay, boxShadow: `0 0 10px ${COLORS.cyan}` }}
        />
      ))}
    </div>
  );
}

/* ---------------- navbar ---------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: scrolled ? "rgba(7,10,18,0.75)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? `1px solid ${COLORS.border}` : "1px solid transparent",
        transition: "background 0.3s ease, border-color 0.3s ease",
      }}
    >
      <nav style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button
          onClick={() => scrollToId("home")}
          className="sr-mono"
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", fontWeight: 600, color: COLORS.text, letterSpacing: "0.02em" }}
          aria-label="Go to top"
        >
          SR<span style={{ color: COLORS.cyan }}>.</span>
        </button>

        <div className="sr-nav-desktop" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollToId(l.id)}
              className="sr-nav-link"
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.92rem", fontWeight: 500 }}
            >
              {l.label}
            </button>
          ))}
          <button onClick={() => scrollToId("contact")} className="sr-btn-primary" style={{ padding: "10px 20px", borderRadius: 999, fontSize: "0.9rem" }}>
            Let's Connect
          </button>
        </div>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="sr-nav-mobile-toggle"
          style={{ display: "none", background: "none", border: "none", color: COLORS.text, cursor: "pointer" }}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="sr-nav-mobile-panel sr-glass" style={{ margin: "0 16px 16px", borderRadius: 16, padding: 20, display: "flex", flexDirection: "column", gap: 6 }}>
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => { scrollToId(l.id); setMenuOpen(false); }}
              style={{ background: "none", border: "none", color: COLORS.text, textAlign: "left", padding: "12px 8px", fontSize: "1rem", cursor: "pointer", borderRadius: 10 }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => { scrollToId("contact"); setMenuOpen(false); }}
            className="sr-btn-primary"
            style={{ marginTop: 8, padding: "12px 20px", borderRadius: 12 }}
          >
            Let's Connect
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .sr-nav-desktop { display: none !important; }
          .sr-nav-mobile-toggle { display: inline-flex !important; }
        }
        @media (min-width: 861px) {
          .sr-nav-mobile-panel { display: none !important; }
        }
      `}</style>
    </header>
  );
}

/* ---------------- hero ---------------- */
function Hero() {
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "140px 24px 80px", position: "relative" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 56, alignItems: "center" }} className="sr-hero-grid">
        <div>
          <Reveal>
            <span className="sr-badge" style={{ marginBottom: 26 }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: COLORS.cyan, animation: "sr-pulse-dot 1.6s ease-in-out infinite" }} />
              Currently learning Web Development + AI/ML
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="sr-mono" style={{ color: COLORS.textMuted, fontSize: "1rem", marginBottom: 14 }}>
              $ whoami<span className="sr-cursor" />
            </p>
            <h1 style={{ fontSize: "clamp(2.6rem, 6vw, 4.4rem)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: 8 }}>
              Hi, I'm Sujitha R 👋
            </h1>
            <h2 className="sr-grad-text" style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.2rem)", fontWeight: 700, marginBottom: 22, lineHeight: 1.2 }}>
              Aspiring Software Developer &amp; AI/ML Enthusiast
            </h2>
            <p style={{ color: COLORS.textMuted, fontSize: "1.05rem", lineHeight: 1.75, maxWidth: 560, marginBottom: 36 }}>
              2nd-year B.E. CSE (AIML) student passionate about building intelligent applications, modern web experiences, and practical solutions using technology.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 32 }}>
              <button onClick={() => scrollToId("projects")} className="sr-btn-primary" style={{ padding: "14px 26px", borderRadius: 12, fontSize: "0.98rem" }}>
                View My Projects
              </button>
              <button onClick={() => scrollToId("contact")} className="sr-btn-ghost" style={{ padding: "14px 26px", borderRadius: 12, fontSize: "0.98rem" }}>
                Let's Connect
              </button>
              <button
                disabled
                title="Resume coming soon"
                className="sr-btn-ghost"
                style={{ padding: "14px 22px", borderRadius: 12, fontSize: "0.98rem", display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <Download size={16} /> Resume
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div style={{ display: "flex", gap: 14 }}>
              {[
                { icon: Github, href: SOCIALS.github, label: "GitHub" },
                { icon: Linkedin, href: SOCIALS.linkedin, label: "LinkedIn" },
                { icon: Code2, href: SOCIALS.leetcode, label: "LeetCode" },
                { icon: Mail, href: `mailto:${SOCIALS.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="sr-glass"
                  style={{ width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.text, transition: "transform 0.2s ease, border-color 0.2s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <TerminalVisual />
        </Reveal>
      </div>

      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", color: COLORS.textMuted, animation: "sr-float-slow 2.4s ease-in-out infinite" }}>
        <ChevronDown size={22} />
      </div>

      <style>{`
        @media (max-width: 900px) {
          .sr-hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function TerminalVisual() {
  const lines = [
    { k: "developer", v: '"Sujitha R"' },
    { k: "branch", v: '"learning-and-building"' },
    { k: "stack", v: "[Python, Java, C++, SQL]" },
    { k: "focus", v: '"web · ai · ml"' },
    { k: "status", v: '"building..."' },
  ];
  return (
    <div className="sr-glass" style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 30px 80px -30px rgba(91,141,239,0.35)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
        <span style={{ width: 11, height: 11, borderRadius: 999, background: "#FF5F57" }} />
        <span style={{ width: 11, height: 11, borderRadius: 999, background: "#FEBC2E" }} />
        <span style={{ width: 11, height: 11, borderRadius: 999, background: "#28C840" }} />
        <span className="sr-mono" style={{ marginLeft: 10, fontSize: "0.78rem", color: COLORS.textMuted }}>profile.json</span>
      </div>
      <div className="sr-mono" style={{ padding: "26px 24px", fontSize: "0.9rem", lineHeight: 2 }}>
        <div style={{ color: COLORS.textMuted }}>{"{"}</div>
        {lines.map((l, i) => (
          <div key={l.k} style={{ paddingLeft: 20 }}>
            <span style={{ color: COLORS.cyan }}>{l.k}</span>
            <span style={{ color: COLORS.textMuted }}>: </span>
            <span style={{ color: COLORS.purple }}>{l.v}</span>
            {i < lines.length - 1 && <span style={{ color: COLORS.textMuted }}>,</span>}
          </div>
        ))}
        <div style={{ color: COLORS.textMuted }}>{"}"}</div>
      </div>
      <div style={{ padding: "0 24px 24px" }}>
        <div style={{ height: 1, background: COLORS.border, marginBottom: 18 }} />
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {[Brain, Code2, Database].map((Icon, i) => (
            <div key={i} style={{ width: 46, height: 46, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.05)", border: `1px solid ${COLORS.border}`, color: COLORS.blue, animation: `sr-float ${6 + i}s ease-in-out infinite` }}>
              <Icon size={20} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- about ---------------- */
function About() {
  const cards = [
    { icon: GraduationCap, title: "Student Developer", desc: "B.E. CSE – AIML" },
    { icon: Compass, title: "Tech Explorer", desc: "Web Development + AI/ML" },
    { icon: Rocket, title: "Continuous Learner", desc: "Always learning and building" },
  ];
  return (
    <SectionShell id="about" eyebrow="// 01 — about.md" title="About Me">
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 48, alignItems: "start" }} className="sr-about-grid">
        <Reveal delay={0.05}>
          <p style={{ color: COLORS.textMuted, fontSize: "1.05rem", lineHeight: 1.85, marginBottom: 18 }}>
            I'm Sujitha R, a 2nd-year B.E. Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Jeppiaar Engineering College.
          </p>
          <p style={{ color: COLORS.textMuted, fontSize: "1.05rem", lineHeight: 1.85, marginBottom: 18 }}>
            I enjoy exploring technology, building projects, solving programming problems, and continuously improving my development skills. My current focus is on strengthening my foundations in software development, web development, artificial intelligence, and machine learning.
          </p>
          <p style={{ color: COLORS.textMuted, fontSize: "1.05rem", lineHeight: 1.85 }}>
            I believe in learning by building, experimenting with new technologies, and turning ideas into practical projects.
          </p>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={0.1 + i * 0.08}>
              <div className="sr-card" style={{ padding: 22, display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: "rgba(91,141,239,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.blue, flexShrink: 0 }}>
                  <c.icon size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: 4 }}>{c.title}</h3>
                  <p style={{ color: COLORS.textMuted, fontSize: "0.92rem" }}>{c.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 860px) { .sr-about-grid { grid-template-columns: 1fr !important; } }`}</style>
    </SectionShell>
  );
}

/* ---------------- skills ---------------- */
function Skills() {
  return (
    <SectionShell id="skills" eyebrow="$ ls skills/" title="Skills" subtitle="Grouped by area, labeled honestly by how comfortable I currently am with each — not exaggerated.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }} className="sr-skills-grid">
        {SKILL_GROUPS.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 0.08}>
            <div className="sr-card" style={{ padding: 26 }}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: 18 }}>{group.title}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {group.skills.map((s) => (
                  <span key={s.name} className="sr-badge">
                    <span style={{ width: 7, height: 7, borderRadius: 999, background: LEVEL_COLOR[s.level] }} />
                    {s.name}
                    <span style={{ color: COLORS.textMuted }}>· {s.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`@media (max-width: 760px) { .sr-skills-grid { grid-template-columns: 1fr !important; } }`}</style>
    </SectionShell>
  );
}

/* ---------------- tech stack ---------------- */
function TechStack() {
  return (
    <SectionShell id="techstack" eyebrow="$ stack --list" title="Tech Stack">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16 }} className="sr-stack-grid">
        {TECH_STACK.map((t, i) => (
          <Reveal key={t.name} delay={(i % 6) * 0.05}>
            <div
              className="sr-card"
              title={t.name}
              style={{ aspectRatio: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: 14, cursor: "default", position: "relative" }}
            >
              <t.icon size={26} color={COLORS.blue} />
              <span className="sr-mono" style={{ fontSize: "0.7rem", color: COLORS.textMuted, textAlign: "center" }}>{t.name}</span>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`
        @media (max-width: 900px) { .sr-stack-grid { grid-template-columns: repeat(4, 1fr) !important; } }
        @media (max-width: 560px) { .sr-stack-grid { grid-template-columns: repeat(3, 1fr) !important; } }
      `}</style>
    </SectionShell>
  );
}

/* ---------------- projects ---------------- */
function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter));

  return (
    <SectionShell id="projects" eyebrow="$ git log --projects" title="Featured Projects">
      <Reveal delay={0.05}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 36 }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={filter === f ? "sr-btn-primary" : "sr-btn-ghost"}
              style={{ padding: "9px 18px", borderRadius: 999, fontSize: "0.88rem" }}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      {filtered.length === 0 ? (
        <Reveal>
          <div className="sr-card" style={{ padding: 40, textAlign: "center", color: COLORS.textMuted }}>
            No {filter} projects yet — this space is reserved for what's next.
          </div>
        </Reveal>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 22 }} className="sr-projects-grid">
          {filtered.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.07}>
              <div className="sr-card" style={{ padding: 28, height: "100%", display: "flex", flexDirection: "column" }}>
                <div
                  style={{
                    height: 120, borderRadius: 14, marginBottom: 20,
                    background: `linear-gradient(135deg, rgba(91,141,239,0.18), rgba(155,109,255,0.18))`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    border: `1px dashed ${COLORS.border}`,
                  }}
                  role="img"
                  aria-label={`${p.title} illustration`}
                >
                  <Brain size={30} color={COLORS.blue} style={{ opacity: 0.6 }} />
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: 10 }}>{p.title}</h3>
                <p style={{ color: COLORS.textMuted, fontSize: "0.92rem", lineHeight: 1.65, marginBottom: 18, flexGrow: 1 }}>{p.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                  {p.tech.map((t) => (
                    <span key={t} className="sr-mono" style={{ fontSize: "0.72rem", padding: "5px 10px", borderRadius: 8, background: "rgba(255,255,255,0.05)", color: COLORS.textMuted, border: `1px solid ${COLORS.border}` }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <a
                    href={p.github}
                    className="sr-btn-ghost"
                    style={{ padding: "9px 16px", borderRadius: 10, fontSize: "0.85rem", display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none" }}
                    title={p.github === "#" ? "Repository link coming soon" : "View on GitHub"}
                  >
                    <Github size={15} /> GitHub
                  </a>
                  {p.demo && (
                    <a href={p.demo} className="sr-btn-ghost" style={{ padding: "9px 16px", borderRadius: 10, fontSize: "0.85rem", display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none" }}>
                      <ArrowUpRight size={15} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
      <style>{`@media (max-width: 780px) { .sr-projects-grid { grid-template-columns: 1fr !important; } }`}</style>
    </SectionShell>
  );
}

/* ---------------- education ---------------- */
function Education() {
  const focus = ["Programming", "Data Structures", "Artificial Intelligence", "Machine Learning", "Software Engineering", "Web Development"];
  return (
    <SectionShell id="education" eyebrow="$ cat education.log" title="Education">
      <Reveal>
        <div style={{ display: "flex", gap: 24 }} className="sr-edu-row">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ width: 14, height: 14, borderRadius: 999, background: COLORS.cyan, boxShadow: `0 0 12px ${COLORS.cyan}` }} />
            <span style={{ flexGrow: 1, width: 2, background: `linear-gradient(${COLORS.cyan}, transparent)`, marginTop: 6 }} />
          </div>
          <div className="sr-card" style={{ padding: 28, flexGrow: 1 }}>
            <p className="sr-mono" style={{ color: COLORS.cyan, fontSize: "0.85rem", marginBottom: 8 }}>2025 — Present</p>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 600, marginBottom: 4 }}>B.E. Computer Science and Engineering — AIML</h3>
            <p style={{ color: COLORS.textMuted, marginBottom: 16 }}>Jeppiaar Engineering College</p>
            <span className="sr-badge" style={{ marginBottom: 20 }}>Current Status · 2nd Year</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {focus.map((f) => (
                <span key={f} className="sr-mono" style={{ fontSize: "0.75rem", padding: "6px 12px", borderRadius: 8, background: "rgba(255,255,255,0.05)", border: `1px solid ${COLORS.border}`, color: COLORS.textMuted }}>
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

/* ---------------- certifications ---------------- */
function Certifications() {
  return (
    <SectionShell id="certifications" eyebrow="$ ls certifications/" title="Certifications">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }} className="sr-certs-grid">
        {CERTIFICATIONS.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.08}>
            <div className="sr-card" style={{ padding: 26, display: "flex", gap: 18 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(155,109,255,0.14)", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.purple, flexShrink: 0 }}>
                <Award size={22} />
              </div>
              <div style={{ flexGrow: 1 }}>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: 4 }}>{c.name}</h3>
                <p style={{ color: COLORS.textMuted, fontSize: "0.9rem", marginBottom: 2 }}>{c.org}</p>
                <p className="sr-mono" style={{ color: COLORS.textMuted, fontSize: "0.78rem", marginBottom: 14 }}>{c.year} · {c.category}</p>
                <a href={c.link} className="sr-btn-ghost" style={{ padding: "8px 14px", borderRadius: 10, fontSize: "0.82rem", display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none" }} title="Certificate link coming soon">
                  <ExternalLink size={14} /> View Certificate
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`@media (max-width: 760px) { .sr-certs-grid { grid-template-columns: 1fr !important; } }`}</style>
    </SectionShell>
  );
}

/* ---------------- learning journey ---------------- */
function LearningJourney() {
  return (
    <SectionShell id="learning" eyebrow="$ git branch --learning" title="Currently Learning 🚀" subtitle="Three active branches — each a track I'm working through right now.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="sr-learn-grid">
        {LEARNING_TRACKS.map((track, i) => (
          <Reveal key={track.branch} delay={i * 0.08}>
            <div className="sr-glass" style={{ borderRadius: 16, overflow: "hidden" }}>
              <div style={{ padding: "12px 16px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 8 }}>
                <GitBranch size={14} color={COLORS.cyan} />
                <span className="sr-mono" style={{ fontSize: "0.78rem", color: COLORS.cyan }}>{track.branch}</span>
              </div>
              <div className="sr-mono" style={{ padding: "18px 16px", fontSize: "0.85rem", lineHeight: 2.1 }}>
                {track.items.map((item) => (
                  <div key={item} style={{ color: COLORS.textMuted }}>
                    <span style={{ color: COLORS.purple }}>→</span> {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`@media (max-width: 860px) { .sr-learn-grid { grid-template-columns: 1fr !important; } }`}</style>
    </SectionShell>
  );
}

/* ---------------- coding profiles ---------------- */
function CodingProfiles() {
  return (
    <SectionShell id="coding" eyebrow="$ open profiles" title="Code. Build. Learn. Repeat.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }} className="sr-coding-grid">
        <Reveal>
          <div className="sr-card" style={{ padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <Github size={22} />
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>GitHub</h3>
            </div>
            <p style={{ color: COLORS.textMuted, fontSize: "0.92rem", marginBottom: 20 }}>
              Repositories and commit history live here as projects ship — check the profile for the latest.
            </p>
            <a href={SOCIALS.github} target="_blank" rel="noreferrer" className="sr-btn-primary" style={{ padding: "10px 18px", borderRadius: 10, fontSize: "0.88rem", display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none" }}>
              Visit Profile <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="sr-card" style={{ padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <Terminal size={22} />
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>LeetCode</h3>
            </div>
            <p style={{ color: COLORS.textMuted, fontSize: "0.92rem", marginBottom: 20 }}>
              Working through data structures and algorithms problems, one at a time.
            </p>
            <a href={SOCIALS.leetcode} target="_blank" rel="noreferrer" className="sr-btn-primary" style={{ padding: "10px 18px", borderRadius: 10, fontSize: "0.88rem", display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none" }}>
              Visit Profile <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
      <style>{`@media (max-width: 760px) { .sr-coding-grid { grid-template-columns: 1fr !important; } }`}</style>
    </SectionShell>
  );
}

/* ---------------- achievements ---------------- */
function Achievements() {
  return (
    <SectionShell id="achievements" eyebrow="$ mkdir achievements" title="Achievements & Highlights">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }} className="sr-ach-grid">
        {ACHIEVEMENTS.map((a, i) => (
          <Reveal key={a.label} delay={i * 0.06}>
            <div className="sr-card" style={{ padding: 22, textAlign: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(53,224,201,0.12)", color: COLORS.cyan, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                <a.icon size={20} />
              </div>
              <h3 style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: 4 }}>{a.label}</h3>
              <p style={{ color: COLORS.textMuted, fontSize: "0.78rem" }}>{a.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`
        @media (max-width: 900px) { .sr-ach-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 560px) { .sr-ach-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </SectionShell>
  );
}

/* ---------------- contact ---------------- */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${SOCIALS.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputStyle = {
    width: "100%", padding: "13px 14px", borderRadius: 10,
    background: "rgba(255,255,255,0.04)", border: `1px solid ${COLORS.border}`,
    color: COLORS.text, fontSize: "0.95rem", fontFamily: "inherit", outline: "none",
  };

  return (
    <SectionShell
      id="contact"
      eyebrow="$ ./connect.sh"
      title="Let's Build Something Together"
      subtitle="Whether it's a project idea, internship opportunity, collaboration, or simply a tech conversation, feel free to connect with me."
    >
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40 }} className="sr-contact-grid">
        <Reveal>
          <form onSubmit={handleSubmit} className="sr-card" style={{ padding: 30, display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label htmlFor="name" style={{ display: "block", fontSize: "0.85rem", color: COLORS.textMuted, marginBottom: 6 }}>Name</label>
              <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" style={{ display: "block", fontSize: "0.85rem", color: COLORS.textMuted, marginBottom: 6 }}>Email</label>
              <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="message" style={{ display: "block", fontSize: "0.85rem", color: COLORS.textMuted, marginBottom: 6 }}>Message</label>
              <textarea id="message" required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: "vertical" }} placeholder="What's on your mind?" />
            </div>
            <button type="submit" className="sr-btn-primary" style={{ padding: "13px 20px", borderRadius: 10, fontSize: "0.95rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Send size={16} /> Send Message
            </button>
            {sent && <p style={{ color: COLORS.cyan, fontSize: "0.85rem" }}>Opening your email client to send this along...</p>}
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { icon: Mail, label: SOCIALS.email, href: `mailto:${SOCIALS.email}` },
              { icon: Linkedin, label: "LinkedIn", href: SOCIALS.linkedin },
              { icon: Github, label: "GitHub", href: SOCIALS.github },
              { icon: Code2, label: "LeetCode", href: SOCIALS.leetcode },
            ].map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="sr-card" style={{ padding: 18, display: "flex", alignItems: "center", gap: 14, textDecoration: "none", color: COLORS.text }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(91,141,239,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.blue }}>
                  <Icon size={18} />
                </div>
                <span style={{ fontSize: "0.92rem" }}>{label}</span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
      <style>{`@media (max-width: 860px) { .sr-contact-grid { grid-template-columns: 1fr !important; } }`}</style>
    </SectionShell>
  );
}

/* ---------------- footer ---------------- */
function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${COLORS.border}`, padding: "40px 24px", position: "relative", zIndex: 2 }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
        <div>
          <p style={{ fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif" }}>Sujitha R</p>
          <p style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>Building, learning, and exploring the world of technology.</p>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { icon: Github, href: SOCIALS.github },
            { icon: Linkedin, href: SOCIALS.linkedin },
            { icon: Code2, href: SOCIALS.leetcode },
            { icon: Mail, href: `mailto:${SOCIALS.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noreferrer" className="sr-glass" style={{ width: 38, height: 38, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.text }}>
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "24px auto 0", paddingTop: 20, borderTop: `1px solid ${COLORS.border}`, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10 }}>
        <p style={{ color: COLORS.textMuted, fontSize: "0.8rem" }}>© 2026 Sujitha R. All rights reserved.</p>
        <p className="sr-mono" style={{ color: COLORS.textMuted, fontSize: "0.78rem" }}>Designed &amp; built with ❤️ and code</p>
      </div>
    </footer>
  );
}

/* ---------------- app ---------------- */
export default function Portfolio() {
  return (
    <div className="sr-root">
      <style>{GLOBAL_STYLES}</style>
      <BackgroundFX />
      <Navbar />
      <main style={{ position: "relative", zIndex: 2 }}>
        <Hero />
        <About />
        <Skills />
        <TechStack />
        <Projects />
        <Education />
        <Certifications />
        <LearningJourney />
        <CodingProfiles />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
