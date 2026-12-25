# Daniel Pavela — Personal Portfolio

A personal portfolio website showcasing my projects, academic achievements, experience, open-source work, and resume. Deployed to [danielpavela.pages.dev](danielpavela.pages.dev)
<img width="1274" height="687" alt="image" src="https://github.com/user-attachments/assets/ca920e96-52fb-470c-b08a-789b455a075b" />

## Structure

- `index.html` — Main single-page portfolio (Hero, Metrics, Selected Work with case-study modal, Achievements, Experience, Open Source, Contact)
- `resume.html` — Dedicated 1-page A4 resume view (`Print / Save as PDF`)
- `styles.css` — Editorial light/dark design system (`Instrument Serif`, `Plus Jakarta Sans`)
- `data.js` — All structured portfolio content in one easy-to-edit file
- `app.js` — Project/course filters, case-study modal, SVG blueprint diagrams, theme toggle, copy email, scroll reveals, and live GitHub stat hydration
- `assets/daniel.jpeg` — 800×800 portrait

## Preview Locally

No install or build step needed — open `index.html` directly, or run a quick local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

- Edit `data.js` to add new projects, roles, courses, or links (for example, adding a live URL for **Anchr**).
- To deploy on `pavela.net`, GitHub Pages, Netlify, or Cloudflare Pages, publish the contents of this folder as static assets.
