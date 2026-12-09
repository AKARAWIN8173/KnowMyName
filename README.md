# KnowMyName — Akarawin Tyesang Portfolio

Personal portfolio of **Akarawin Tyesang (Time)** — Full Stack & Backend Developer,
IT student at Kamphaeng Phet Technical College.

**Live site:** https://akarawin8173.github.io/KnowMyName/

เว็บไซต์ Portfolio ส่วนตัวของ อัครวินท์ ต่ายแสง (ธาม) รองรับทั้งภาษาอังกฤษและภาษาไทย
(กดปุ่มรูปโลกบนเมนูเพื่อเปลี่ยนภาษา)

## Features

- Black, white & gold minimal theme with a mouse-following hero spotlight
- Torn-paper photo collage and stacked photo albums with a full-screen lightbox
- Know Me page — personal info, education, experience and interests
- All Projects page pulled live from the GitHub API
- Project detail pages, contact popup and English / Thai language toggle
- Responsive layout for desktop, tablet and mobile

## Tech stack

React 19 · Vite 8 · JavaScript · CSS (custom properties, clip-path) · GitHub REST API · ESLint

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
npm run lint
```

## Project structure

```
├── index.html              # Home
├── about.html              # Know Me
├── projects.html           # All projects (GitHub)
├── project.html            # Project detail (?id=knowmyname | esport)
├── public/                 # Static files (favicon)
├── src/
│   ├── entries/            # Entry script for each HTML page
│   ├── pages/              # Page components (Home, About, Projects, ProjectDetail)
│   ├── components/         # Shared UI (Navbar, Hero, TornAlbum, Lightbox, …)
│   ├── i18n/               # Language provider + useLang() hook (EN / TH)
│   ├── utils/              # Helpers (base-aware URLs, contact popup event)
│   ├── styles/             # Global styles and theme variables
│   └── assets/             # Images, chess pieces and social icons
└── .github/workflows/      # Auto-deploy to GitHub Pages on push to main
```

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages through
`.github/workflows/deploy.yml`.
In the repository settings, **Settings → Pages → Source** must be set to **GitHub Actions**.

## Contact

- Email: tmzolokung@gmail.com
- GitHub: [@AKARAWIN8173](https://github.com/AKARAWIN8173)
