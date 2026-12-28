import {
  Wallet, ListTodo, FolderOpen, StickyNote, Timer, Link2,
  Trophy, Code2, Award, Rocket, Target,
  Coffee, Binary, Cpu, Database, FileCode2, Palette, Braces, GitBranch, Github,
} from "lucide-react";
import { COLORS } from "./theme.js";

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const SOCIALS = {
  github: "https://github.com/rsujitha812-svg",
  linkedin: "https://www.linkedin.com/in/sujitha-r",
  email: "rsujitha812@gmail.com",
};

export const SKILL_GROUPS = [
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

export const LEVEL_COLOR = { Learning: COLORS.cyan, Familiar: COLORS.blue, Intermediate: COLORS.purple };

export const TECH_STACK = [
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

export const PROJECTS = [
  {
    title: "Expense Tracker",
    description: "Python CLI to log expenses, group by category, view monthly summaries, and export to CSV. Data stored in local JSON.",
    tech: ["Python", "CLI", "JSON", "CSV"],
    tags: ["Python", "CLI"],
    github: "https://github.com/rsujitha812-svg/expense-tracker",
    live: null,
    icon: Wallet,
  },
  {
    title: "Task Manager CLI",
    description: "Command-line task manager with priorities, due dates, status filters, and persistent storage.",
    tech: ["Python", "CLI", "JSON"],
    tags: ["Python", "CLI"],
    github: "https://github.com/rsujitha812-svg/task-manager-cli",
    live: null,
    icon: ListTodo,
  },
  {
    title: "File Organizer",
    description: "Utility that sorts files into folders by extension or modification date, with dry-run preview mode.",
    tech: ["Python", "CLI", "Pathlib"],
    tags: ["Python", "CLI"],
    github: "https://github.com/rsujitha812-svg/file-organizer",
    live: null,
    icon: FolderOpen,
  },
  {
    title: "QuickNotes",
    description: "Fast browser notes app with sidebar, live search, and localStorage persistence. Clean glass UI, no account needed.",
    tech: ["HTML", "CSS", "JavaScript"],
    tags: ["Web", "Frontend"],
    github: "https://github.com/rsujitha812-svg/quicknotes",
    live: "https://quicknotes-sujitha.vercel.app",
    icon: StickyNote,
  },
  {
    title: "Pomodoro Focus",
    description: "Elegant Pomodoro timer with focus / short / long break modes, circular progress, and daily session stats stored locally.",
    tech: ["HTML", "CSS", "JavaScript"],
    tags: ["Web", "Frontend"],
    github: "https://github.com/rsujitha812-svg/pomodoro-focus",
    live: "https://pomodoro-sujitha.vercel.app",
    icon: Timer,
  },
  {
    title: "LinkVault",
    description: "Personal bookmark manager with tags, search, and edit/delete. All data stays in the browser — private and instant.",
    tech: ["HTML", "CSS", "JavaScript"],
    tags: ["Web", "Frontend"],
    github: "https://github.com/rsujitha812-svg/linkvault",
    live: "https://linkvault-sujitha.vercel.app",
    icon: Link2,
  },
];

export const CERTIFICATIONS = [
  { name: "Data Structures in Python", org: "NPTEL", year: "2026", category: "Python / DS" },
  { name: "IT Foundation Course", org: "Apollo Computer Education", year: "2025", category: "IT Fundamentals" },
];

export const ACHIEVEMENTS = [
  { icon: Trophy, label: "Hackathons", note: "First entry coming soon" },
  { icon: Code2, label: "Coding Practice", note: "Ongoing" },
  { icon: Award, label: "Certifications", note: "2 completed" },
  { icon: Rocket, label: "Projects", note: "6 shipped" },
  { icon: Target, label: "Learning", note: "In progress" },
];
