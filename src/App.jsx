import React, { useState, useEffect, useRef } from "react";
import {
  Github, Linkedin, Mail, ExternalLink, Menu, X,
  Code2, Coffee, Binary, Cpu, Database, FileCode2, Palette, Braces,
  GitBranch, GraduationCap, Rocket, Trophy, Target, Award, Send, Download,
  FolderOpen, ListTodo, Wallet,
} from "lucide-react";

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
  }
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
  @keyframes sr-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  .sr-particle { position: absolute; border-radius: 999px; background: ${COLORS.cyan}; animation: sr-float 8s ease-in-out infinite; }
  .sr-cursor { display: inline-block; width: 2px; height: 1em; background: ${COLORS.cyan}; margin-left: 4px; animation: sr-blink 1s step-start infinite; vertical-align: middle; }
  @media (prefers-reduced-motion: reduce) {
    .sr-particle { animation: none !important; }
    .sr-card, .sr-btn-primary, .sr-btn-ghost { transition: none !important; }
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

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = {
  github: "https://github.com/rsujitha812-svg",
  linkedin: "https://www.linkedin.com/in/sujitha-r",
  email: "rsujitha812@gmail.com",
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
];

const PROJECTS = [
  {
    title: "Expense Tracker",
    description: "Python CLI to log expenses, group by category, view monthly summaries, and export to CSV. Data stored in local JSON.",
    tech: ["Python", "CLI", "JSON", "CSV"],
    tags: ["Python", "CLI"],
    github: "https://github.com/rsujitha812-svg/expense-tracker",
    icon: Wallet,
  },
  {
    title: "Task Manager CLI",
    description: "Command-line task manager with priorities, due dates, status filters, and persistent storage.",
    tech: ["Python", "CLI", "JSON"],
    tags: ["Python", "CLI"],
    github: "https://github.com/rsujitha812-svg/task-manager-cli",
    icon: ListTodo,
  },
  {
    title: "File Organizer",
    description: "Utility that sorts files into folders by extension or modification date, with dry-run preview mode.",
    tech: ["Python", "CLI", "Pathlib"],
    tags: ["Python", "CLI"],
    github: "https://github.com/rsujitha812-svg/file-organizer",
    icon: FolderOpen,
  },
];

const CERTIFICATIONS = [
  { name: "Data Structures in Python", org: "NPTEL", year: "2026", category: "Python / DS" },
  { name: "IT Foundation Course", org: "Apollo Computer Education", year: "2025", category: "IT Fundamentals" },
];

const ACHIEVEMENTS = [
  { icon: Trophy, label: "Hackathons", note: "First entry coming soon" },
  { icon: Code2, label: "Coding Practice", note: "Ongoing" },
  { icon: Award, label: "Certifications", note: "2 completed" },
  { icon: Rocket, label: "Projects", note: "3 shipped" },
  { icon: Target, label: "Learning", note: "In progress" },
];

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

function BackgroundFX() {
  const particles = [
    { top: "12%", left: "8%", size: 4, delay: "0s" },
    { top: "22%", left: "82%", size: 3, delay: "1.2s" },
    { top: "48%", left: "18%", size: 5, delay: "2.1s" },
    { top: "65%", left: "70%", size: 3, delay: "0.6s" },
    { top: "80%", left: "30%", size: 4, delay: "1.8s" },
  ];
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
      <div className="sr-blob" style={{ width: 480, height: 480, top: "-10%", left: "-8%", background: COLORS.blue }} />
      <div className="sr-blob" style={{ width: 460, height: 460, top: "20%", right: "-12%", background: COLORS.purple }} />
      <div className="sr-blob" style={{ width: 380, height: 380, bottom: "-10%", left: "30%", background: COLORS.cyan, opacity: 0.22 }} />
      <div className="sr-grid-bg" />
      {particles.map((p, i) => (
        <span key={i} className="sr-particle" style={{ top: p.top, left: p.left, width: p.size, height: p.size, animationDelay: p.delay, boxShadow: `0 0 10px ${COLORS.cyan}` }} />
      ))}
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      background: scrolled ? "rgba(7,10,18,0.75)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? `1px solid ${COLORS.border}` : "1px solid transparent",
      transition: "background 0.3s ease, border-color 0.3s ease",
    }}>
      <nav style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={() => scrollToId("home")} className="sr-mono" style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", fontWeight: 600, color: COLORS.text }}>
          SR<span style={{ color: COLORS.cyan }}>.</span>
        </button>
        <div className="sr-nav-desktop" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {NAV_LINKS.map((l) => (
            <button key={l.id} onClick={() => scrollToId(l.id)} className="sr-nav-link" style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.92rem", fontWeight: 500 }}>
              {l.label}
            </button>
          ))}
          <button onClick={() => scrollToId("contact")} className="sr-btn-primary" style={{ padding: "10px 20px", borderRadius: 999, fontSize: "0.9rem" }}>
            Let&apos;s Connect
          </button>
        </div>
        <button onClick={() => setMenuOpen((v) => !v)} className="sr-nav-mobile-toggle" style={{ display: "none", background: "none", border: "none", color: COLORS.text, cursor: "pointer" }} aria-label="Toggle menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="sr-glass" style={{ margin: "0 16px 16px", borderRadius: 16, padding: 20, display: "flex", flexDirection: "column", gap: 6 }}>
          {NAV_LINKS.map((l) => (
            <button key={l.id} onClick={() => { scrollToId(l.id); setMenuOpen(false); }} style={{ background: "none", border: "none", color: COLORS.text, textAlign: "left", padding: "10px 8px", cursor: "pointer", fontSize: "1rem" }}>
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px 24px 80px", position: "relative" }}>
      <div className="sr-hero-grid" style={{ maxWidth: 1180, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 48, alignItems: "center" }}>
        <div>
          <Reveal>
            <Eyebrow>$ whoami</Eyebrow>
            <h1 style={{ fontSize: "clamp(2.4rem, 5.5vw, 3.6rem)", fontWeight: 700, marginTop: 16, marginBottom: 16, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
              Hi, I&apos;m <span className="sr-grad-text">Sujitha R</span>
            </h1>
            <p style={{ color: COLORS.textMuted, fontSize: "1.08rem", lineHeight: 1.75, maxWidth: 520, marginBottom: 32 }}>
              2nd-year B.E. CSE student building practical tools with Python and the web. Focused on clean code, solid fundamentals, and shipping real projects.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 28 }}>
              <button onClick={() => scrollToId("projects")} className="sr-btn-primary" style={{ padding: "14px 24px", borderRadius: 12, fontSize: "0.95rem" }}>
                View Projects
              </button>
              <a href={`mailto:${SOCIALS.email}`} className="sr-btn-ghost" style={{ padding: "14px 24px", borderRadius: 12, fontSize: "0.95rem", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                Contact Me
              </a>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { icon: Github, href: SOCIALS.github, label: "GitHub" },
                { icon: Linkedin, href: SOCIALS.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${SOCIALS.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="sr-glass" style={{ width: 42, height: 42, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.text }} aria-label={label}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <div className="sr-glass" style={{ borderRadius: 20, padding: 28, fontFamily: "'JetBrains Mono', monospace", fontSize: "0.88rem" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
              <span style={{ width: 10, height: 10, borderRadius: 999, background: "#ff5f57" }} />
              <span style={{ width: 10, height: 10, borderRadius: 999, background: "#febc2e" }} />
              <span style={{ width: 10, height: 10, borderRadius: 999, background: "#28c840" }} />
            </div>
            <p style={{ color: COLORS.cyan, marginBottom: 8 }}>$ cat about.txt</p>
            <p style={{ color: COLORS.textMuted, lineHeight: 1.7 }}>
              name: Sujitha R<br />
              role: CSE Student<br />
              focus: Python · Web · Fundamentals<br />
              status: building &amp; learning
              <span className="sr-cursor" />
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <SectionShell id="about" eyebrow="$ cat about.md" title="About Me" subtitle="Curious CS student who enjoys turning ideas into working tools.">
      <Reveal>
        <div className="sr-glass" style={{ borderRadius: 18, padding: "28px 32px", lineHeight: 1.8, color: COLORS.textMuted, fontSize: "1.02rem", maxWidth: 720 }}>
          I&apos;m a second-year Computer Science student focused on programming fundamentals, clean problem-solving, and practical software. I build small, useful tools in Python and keep improving my web skills. I care about readable code, good structure, and shipping things that actually work.
        </div>
      </Reveal>
    </SectionShell>
  );
}

function Skills() {
  return (
    <SectionShell id="skills" eyebrow="$ ls skills/" title="Skills">
      <div className="sr-skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.08}>
            <div className="sr-card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: "1.1rem", marginBottom: 16 }}>{group.title}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {group.skills.map((s) => (
                  <div key={s.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.95rem" }}>{s.name}</span>
                    <span className="sr-badge" style={{ color: LEVEL_COLOR[s.level] || COLORS.textMuted, borderColor: "transparent", background: "rgba(255,255,255,0.04)" }}>
                      {s.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <div style={{ marginTop: 36, display: "flex", flexWrap: "wrap", gap: 12 }}>
          {TECH_STACK.map(({ name, icon: Icon }) => (
            <span key={name} className="sr-badge">
              <Icon size={14} /> {name}
            </span>
          ))}
        </div>
      </Reveal>
    </SectionShell>
  );
}

function Projects() {
  return (
    <SectionShell id="projects" eyebrow="$ ls projects/" title="Projects" subtitle="Practical tools I built and maintain on GitHub.">
      <div className="sr-projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
        {PROJECTS.map((p, i) => {
          const Icon = p.icon;
          return (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="sr-card" style={{ padding: 26, display: "flex", flexDirection: "column", height: "100%" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(91,141,239,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: COLORS.blue }}>
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: 10 }}>{p.title}</h3>
                <p style={{ color: COLORS.textMuted, fontSize: "0.95rem", lineHeight: 1.65, flex: 1, marginBottom: 18 }}>{p.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
                  {p.tech.map((t) => (
                    <span key={t} className="sr-badge" style={{ fontSize: "0.72rem" }}>{t}</span>
                  ))}
                </div>
                <a href={p.github} target="_blank" rel="noreferrer" className="sr-btn-ghost" style={{ padding: "10px 16px", borderRadius: 10, fontSize: "0.88rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, width: "fit-content" }}>
                  <Github size={15} /> View on GitHub <ExternalLink size={13} />
                </a>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

function Education() {
  const focus = ["Programming", "Data Structures", "Web Development", "Software Engineering", "Databases"];
  return (
    <SectionShell id="education" eyebrow="$ cat education.log" title="Education">
      <Reveal>
        <div className="sr-edu-row sr-card" style={{ padding: 28, display: "flex", gap: 28, alignItems: "flex-start" }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(155,109,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.purple, flexShrink: 0 }}>
            <GraduationCap size={26} />
          </div>
          <div>
            <h3 style={{ fontSize: "1.25rem", marginBottom: 6 }}>B.E. Computer Science and Engineering</h3>
            <p style={{ color: COLORS.cyan, fontFamily: "'JetBrains Mono', monospace", fontSize: "0.85rem", marginBottom: 10 }}>2nd Year · Ongoing</p>
            <p style={{ color: COLORS.textMuted, lineHeight: 1.65, marginBottom: 16 }}>Building a strong base in programming, data structures, and software development practices.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {focus.map((f) => (
                <span key={f} className="sr-badge">{f}</span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
      <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {CERTIFICATIONS.map((c, i) => (
          <Reveal key={c.name} delay={0.1 + i * 0.06}>
            <div className="sr-card" style={{ padding: 22 }}>
              <p className="sr-mono" style={{ color: COLORS.cyan, fontSize: "0.78rem", marginBottom: 8 }}>{c.year}</p>
              <h4 style={{ fontSize: "1.02rem", marginBottom: 6 }}>{c.name}</h4>
              <p style={{ color: COLORS.textMuted, fontSize: "0.9rem" }}>{c.org} · {c.category}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

function Achievements() {
  return (
    <SectionShell id="achievements" eyebrow="$ status" title="At a Glance">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
        {ACHIEVEMENTS.map((a, i) => {
          const Icon = a.icon;
          return (
            <Reveal key={a.label} delay={i * 0.06}>
              <div className="sr-card" style={{ padding: 22, textAlign: "center" }}>
                <Icon size={22} style={{ color: COLORS.blue, marginBottom: 10 }} />
                <p style={{ fontWeight: 600, marginBottom: 4 }}>{a.label}</p>
                <p style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>{a.note}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const inputStyle = {
    width: "100%", padding: "12px 14px", borderRadius: 10,
    background: "rgba(255,255,255,0.04)", border: `1px solid ${COLORS.border}`,
    color: COLORS.text, fontSize: "0.95rem", outline: "none", boxSizing: "border-box",
  };
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${SOCIALS.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return (
    <SectionShell id="contact" eyebrow="$ mail" title="Get in Touch" subtitle="Open to internships, collaborations, and learning opportunities.">
      <div className="sr-contact-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 28 }}>
        <Reveal>
          <form onSubmit={onSubmit} className="sr-card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label htmlFor="name" style={{ display: "block", marginBottom: 6, fontSize: "0.88rem", color: COLORS.textMuted }}>Name</label>
              <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" style={{ display: "block", marginBottom: 6, fontSize: "0.88rem", color: COLORS.textMuted }}>Email</label>
              <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="message" style={{ display: "block", marginBottom: 6, fontSize: "0.88rem", color: COLORS.textMuted }}>Message</label>
              <textarea id="message" required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: "vertical" }} placeholder="What's on your mind?" />
            </div>
            <button type="submit" className="sr-btn-primary" style={{ padding: "14px 20px", borderRadius: 12, fontSize: "0.95rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Send size={16} /> {sent ? "Opening mail…" : "Send Message"}
            </button>
          </form>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { icon: Mail, label: SOCIALS.email, href: `mailto:${SOCIALS.email}` },
              { icon: Linkedin, label: "LinkedIn", href: SOCIALS.linkedin },
              { icon: Github, label: "GitHub", href: SOCIALS.github },
            ].map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="sr-card" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, textDecoration: "none", color: COLORS.text }}>
                <Icon size={18} style={{ color: COLORS.cyan }} />
                <span style={{ fontSize: "0.95rem" }}>{label}</span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${COLORS.border}`, padding: "40px 24px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
        <div>
          <p style={{ fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif" }}>Sujitha R</p>
          <p style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>Building, learning, and exploring technology.</p>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { icon: Github, href: SOCIALS.github },
            { icon: Linkedin, href: SOCIALS.linkedin },
            { icon: Mail, href: `mailto:${SOCIALS.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noreferrer" className="sr-glass" style={{ width: 38, height: 38, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.text }}>
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "24px auto 0", paddingTop: 20, borderTop: `1px solid ${COLORS.border}` }}>
        <p style={{ color: COLORS.textMuted, fontSize: "0.8rem" }}>© 2026 Sujitha R. All rights reserved.</p>
      </div>
    </footer>
  );
}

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
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
