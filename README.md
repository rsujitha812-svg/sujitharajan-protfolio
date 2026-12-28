# Sujitha R — Portfolio

Modern dark-themed developer portfolio for **Sujitha R**, 2nd-year B.E. CSE (AIML) student.

**Live design features**
- Terminal / build-log motif throughout
- Smooth reveal animations & micro-interactions
- Fully responsive (mobile-first)
- Accessible focus states
- Glassmorphism cards + gradient accents

## Tech Stack

- React 18
- Vite
- Lucide React icons
- Custom CSS (no Tailwind dependency)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy

### Vercel (recommended)
1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy — no extra config needed

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`

## Customize

Open `src/App.jsx` and update:

| Section | What to change |
|---------|----------------|
| `SOCIALS` | Real GitHub, LinkedIn, LeetCode, email |
| `PROJECTS` | Title, description, tech, GitHub/demo links |
| `CERTIFICATIONS` | Real certificate links |
| Resume button | Point `href` to your PDF in `/public` |

## Project Structure

```
sujitha-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    └── App.jsx          # All components live here (easy to split later)
```

---

Built with care for a clean, professional first impression.
