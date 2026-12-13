# Tej Mahendra, portfolio

React 18 + Vite. No router and no UI libraries.

```bash
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

## Where to edit

| What | File |
| --- | --- |
| Name, intro, email, socials, stats | `src/data/site.js` |
| Experience, education, tech stack | `src/data/site.js` |
| Projects (overview, features, challenges, gallery) | `src/data/projects.json` |
| Certificates | `src/data/credentials.json` |
| LeetCode badges | `src/data/badges.json` |
| Résumé PDF | `public/media/Tej-Mahendra-Resume.pdf` |

## Project gallery

Each project shows its cover, its interface capture (if `screenshot` is set) and every file listed in its `gallery` array. Replace the placeholder images in `public/media/gallery/<slug>/` with real screenshots (960×600 works well) and edit the captions in `projects.json`.

A challenge can carry its fix: use `{ "challenge": "...", "solution": "..." }` instead of a plain string in `challenges`.

## Themes

Light and dark follow the system setting on first visit and are remembered afterwards. Pull the cord in the top-left corner (or tap it, or press Enter on it) to switch. The bottom-right switch changes between the Minimal list and the Original stacked cards. The bottom dock jumps between sections and opens the résumé.

## Project icons

Each project's symbol and colour live in `src/components/ProjectIcon.jsx`, keyed by the project `slug`. Add an entry there when you add a project.

## Skill icons

Tech stack logos come from the `simple-icons` package. `src/components/TechIcon.jsx` maps each skill name in `src/data/site.js` to its logo. Java, SQL and AWS use a plain symbol because the package has no mark for them. When you add a skill, add a line there, or it falls back to its first two letters.
