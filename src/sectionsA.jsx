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
import { Reveal, Eyebrow, SectionShell, scrollToId, useInView } from "./ui.jsx";

export function Hero() {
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
          <div style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "center" }}>
            <div style={{
              width: 220, height: 220, borderRadius: "50%",
              overflow: "hidden",
              border: `3px solid ${COLORS.border}`,
              boxShadow: `0 0 0 6px rgba(91,141,239,0.12), 0 20px 50px -20px rgba(0,0,0,0.6)`,
              position: "relative",
            }}>
              <img
                src="/sujitha.jpg"
                alt="Sujitha R"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
              />
            </div>
            <div className="sr-glass" style={{ borderRadius: 20, padding: 24, fontFamily: "'JetBrains Mono', monospace", fontSize: "0.85rem", width: "100%", maxWidth: 320 }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function About() {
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

export function Skills() {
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
