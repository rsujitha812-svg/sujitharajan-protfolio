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

export function Projects() {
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
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  <a href={p.github} target="_blank" rel="noreferrer" className="sr-btn-ghost" style={{ padding: "10px 16px", borderRadius: 10, fontSize: "0.88rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <Github size={15} /> GitHub <ExternalLink size={13} />
                  </a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="sr-btn-primary" style={{ padding: "10px 16px", borderRadius: 10, fontSize: "0.88rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                      Live Demo <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

export function Education() {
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

export function Achievements() {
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

export function Contact() {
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

export function Footer() {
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
          ].map(({ icon: Icon, href }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer" className="sr-glass" style={{ width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.text }}>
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
