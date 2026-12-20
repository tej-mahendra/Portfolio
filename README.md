<div align="center">

# Tej Mahendra

**I turn everyday problems into things that work.**

The source of my personal portfolio: who I am, what I have built, and how to reach me.

[**Live site → tejmahendra.me**](https://tejmahendra.me/)

![React](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![CSS](https://img.shields.io/badge/Styling-plain_CSS-1572b6?logo=css3&logoColor=white)

![Home page](docs/screenshots/home.webp)

</div>

## About

I'm a full-stack developer and AI engineer from Vijayawada, now based in Hyderabad. I work across web, mobile (Flutter) and machine learning, and I learn by building: most of what is on this site started as a small, everyday frustration that I wanted to fix.

This site is the home for that work. It has my case studies, experience and education, tech stack, certificates, and a printable résumé.

## What is on the site

| Section | What you will find |
| --- | --- |
| **Home** | A short introduction and portrait |
| **About** | Who I am and how I work |
| **Experience and education** | Side by side: my role at TCS, my internship and campus leadership, next to my degree and schooling |
| **Selected work** | A stacked deck of projects. Each card opens a case study with an overview, features, challenges, a gallery and links to the live project and source |
| **Stack** | The tools I have shipped with, from interface to model |
| **Certificates and badges** | Cloud, data and generative-AI certifications with verification links, plus my LeetCode badges |
| **Contact** | Email, GitHub, LinkedIn, LeetCode, and a résumé that "prints" out of a slot before offering the PDF |

The bottom-right switch has **Original**, the site as it is today, and **Grand**, a bigger redesign that is still being built. Choosing Grand opens a coming-soon page.

<table>
  <tr>
    <td><img src="docs/screenshots/work.webp" alt="Selected work" /></td>
    <td><img src="docs/screenshots/case.webp" alt="A project case study" /></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/experience.webp" alt="Experience and education" /></td>
    <td></td>
  </tr>
</table>

## Built with

- **React 18** and **Vite 6**, with no router and no UI framework
- **Plain CSS**, with design tokens for colour, type and motion in `src/styles/`
- **simple-icons** and **react-icons** for technology logos
- Content lives in `src/data/` (one JS file and a few JSON files), so updating the site rarely means touching a component

## Details I cared about

- **Light and dark themes** with no flash on load. The new theme grows out of the pull cord as a circle, using the View Transitions API where the browser supports it.
- **Overlays that behave like pages.** Case studies, the coming-soon page and the résumé each take one history entry, so the browser Back button or a swipe-back closes just the overlay and never leaves the site.
- **Keyboard and screen-reader friendly.** There is a skip link, overlays trap focus and restore it on close, Escape closes them, tabs respond to the arrow keys, and decorative elements are hidden from assistive technology.
- **Respects `prefers-reduced-motion`**, and has print styles that hide the floating controls.
- **Responsive** from small phones to wide desktops. Experience and education stay side by side down to tablet width.
- **SEO basics:** page title and description, canonical URL, Open Graph tags and `Person` structured data.

## Run it locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev       # local preview with hot reload
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Project structure

```
public/
  fonts/                    DM Sans and Instrument Serif, with their licences
  images/                   profile, project covers and galleries, certificates, badges
  resume/                   the résumé PDF
src/
  App.jsx                   page order and which overlay is open
  styles/                   tokens, base, UI primitives, motion
  hooks/                    usePreferences, useOverlay, useReveal, useSpotlight
  lib/                      asset URLs and small helpers
  data/                     everything you edit: site.js and the JSON files
  components/
    ui/                     Icon, TechIcon
    controls/               ThemeCord, SectionDock, LayoutSwitch
    sections/               Hero, About, Experience, Projects, Stack, Credentials, Contact
    overlays/               ProjectDetail, ComingSoon, ResumePrinter
docs/                       project template and README screenshots
```

Each component sits in its own folder with its stylesheet next to it.

## Updating the content

| What | File |
| --- | --- |
| Tagline, intro, About text, email, social links | `src/data/site.js` (`person`) |
| Experience, education, tech stack | `src/data/site.js` |
| Projects and case studies | `src/data/projects.json` |
| Certificates and Credly links | `src/data/credentials.json` |
| LeetCode badges | `src/data/badges.json` |
| Résumé PDF | `public/resume/Tej-Mahendra-Resume.pdf` |

### Adding a project

Copy `docs/project.template.json` into the array in `src/data/projects.json`. Only `slug`, `title` and `summary` are required, and every empty field is hidden. Put the images in `public/images/projects/<slug>/` and write only the file names in the JSON. The optional `hue` (0 to 360) tints the card when a project has no cover image.

A challenge can carry its fix: use `{ "challenge": "...", "solution": "..." }` instead of a plain string.

### Certificates and badges

Each entry in `credentials.json` takes:

| Field | Effect |
| --- | --- |
| `credly` | A Credly badge URL, shown as "Verify on Credly" |
| `link` | Any other verification link, used when there is no Credly URL |
| `image` | A file in `public/images/certificates/`. Without one, an emblem is generated from the issuer |
| `fit` | `"cover"` for a full certificate screenshot |
| `embed` | `true` shows Credly's own badge widget (needs a `credly.com/badges/<id>` URL) |
| `featured` | `true` shows a large card |

### Skills and logos

`src/components/ui/TechIcon.jsx` maps each skill name in `site.js` to its logo. Skills without a logo go in `stackAlso` in `site.js` and appear as text.

## Deployment

`npm run build` writes a static site to `dist/`, which any static host can serve (Vercel, Netlify, GitHub Pages, Cloudflare Pages). There is no client-side router, so no rewrite rules are needed.

## Get in touch

- Email: [reddytej15@gmail.com](mailto:reddytej15@gmail.com)
- GitHub: [@tej-mahendra](https://github.com/tej-mahendra)
- LinkedIn: [tej-mahendra](https://www.linkedin.com/in/tej-mahendra)
- LeetCode: [Tej_Mahendra](https://leetcode.com/u/Tej_Mahendra)

## Credits and licence

The fonts, DM Sans and Instrument Serif, are used under the SIL Open Font License (see `public/fonts/`). The text, photos, résumé and certificates are my own and © Tej Mahendra.
