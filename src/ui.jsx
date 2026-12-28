import React, { useState, useEffect, useRef } from "react";
import {
  Github, Linkedin, Mail, ExternalLink, Menu, X,
  Code2, Coffee, Binary, Cpu, Database, FileCode2, Palette, Braces,
  GitBranch, GraduationCap, Rocket, Trophy, Target, Award, Send, Download,
  FolderOpen, ListTodo, Wallet, StickyNote, Timer, Link2,
} from "lucide-react";
import { COLORS } from "./theme.js";
import {
  NAV_LINKS, SOCIALS, SKILL_GROUPS, LEVEL_COLOR, TECH_STACK,
  PROJECTS, CERTIFICATIONS, ACHIEVEMENTS,
} from "./data.js";

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function useInView(threshold = 0.15) {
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

export function Reveal({ children, delay = 0, className = "", style = {} }) {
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

export function Eyebrow({ children }) {
  return <div className="sr-eyebrow">{children}</div>;
}

export function SectionShell({ id, eyebrow, title, subtitle, children }) {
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

export function BackgroundFX() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(91,141,239,0.12), transparent 70%)", top: "-10%", left: "-8%" }} />
      <div style={{ position: "absolute", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(155,109,255,0.1), transparent 70%)", bottom: "5%", right: "-6%" }} />
      <div style={{ position: "absolute", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(53,224,201,0.08), transparent 70%)", top: "40%", left: "55%" }} />
      {[12, 28, 44, 61, 77].map((left, i) => (
        <span key={i} className="sr-particle" style={{ left: `${left}%`, top: `${20 + i * 12}%`, width: 4 + (i % 3), height: 4 + (i % 3), animationDelay: `${i * 0.7}s`, opacity: 0.35 }} />
      ))}
    </div>
  );
}

export function Navbar() {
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
            Let's Connect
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
