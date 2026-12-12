# Abdallah Ahmed — Portfolio

Personal portfolio of Abdallah Ahmed, a backend developer focused on Laravel
and PHP, based in Cairo, Egypt. Final-year Business Information Systems
student at MCI Academy (graduating June 2027), open to backend internships
and fresh-grad roles.

**Live site:** https://devabdallahahmed.github.io/abdallah-portfolio/

Built with React (Vite) and hand-written CSS. No UI libraries.

## Run it locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
```

This creates a `dist/` folder with the finished static site.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in
`.github/workflows/deploy.yml`, which builds the site and publishes it to
GitHub Pages.

## Editing the content

All text — projects, skills, education, contact details — lives in
`src/data.js`. Edit that one file and the whole site updates. Layout and
styling are in `src/index.css`; components are in `src/App.jsx`.
