export const SOCIALS = {
  github: "https://github.com/rsujitha812-svg",
  linkedin: "https://www.linkedin.com/in/sujitha-r",
  email: "rsujitha812@gmail.com",
};
const gh = (r) => `${SOCIALS.github}/${r}`;
export const WEB = [
  ["QuickNotes", "A fast notes app with live search. Your notes stay saved in the browser, no account needed.", "quicknotes", "https://quicknotes-sujitha.vercel.app"],
  ["Pomodoro Focus", "A focus timer with short and long breaks, a progress ring and daily session stats.", "pomodoro-focus", "https://pomodoro-sujitha.vercel.app"],
  ["LinkVault", "A private bookmark manager with tags and search.", "linkvault", "https://linkvault-sujitha.vercel.app"],
].map(([name, text, repo, live]) => ({ name, text, code: gh(repo), live }));
export const PYTHON = [
  ["Expense Tracker", "Log expenses, see monthly summaries by category and export to CSV.", "expense-tracker"],
  ["Task Manager", "Tasks with priorities, due dates and status filters, saved between runs.", "task-manager-cli"],
  ["File Organizer", "Sorts files by type or date, with a preview before anything moves.", "file-organizer"],
].map(([name, text, repo]) => ({ name, text, code: gh(repo) }));
export const SKILLS = [
  ["Comfortable with", "Python, HTML, CSS"],
  ["Familiar with", "C, C++, SQL, JavaScript, responsive design, Git and GitHub, data structures, OOP"],
  ["Learning now", "Java, databases, software engineering, operating systems"],
];
export const CERTS = [
  ["Data Structures in Python", "NPTEL, 2026"],
  ["IT Foundation Course", "Apollo Computer Education, 2025"],
];
