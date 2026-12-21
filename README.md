# Yale SOM × Computer Science

Static website for the initiatives between Yale SOM and Yale Computer Science: courses, the MBA/MS in Computer Science, the Master's in Technology Management, and alumni-mentored CS senior projects, plus a page that compares the programs.

Built with [Astro](https://astro.build) 5. No backend or database; `npm run build` outputs plain HTML to `dist/`.

## Commands

```sh
npm install
npm run dev       # local dev server with live reload (http://localhost:4321)
npm run build     # build the static site into dist/
npm run preview   # serve the built site
```

Requires Node 20 or newer.

## Where content lives

| What | File |
|---|---|
| Program facts (used by program pages **and** the compare page) | `src/data/programs.ts` |
| Course list | `src/data/courses.ts` |
| Site title, nav, "last checked" date, contact | `src/data/site.ts` |
| Senior projects page text | `src/pages/senior-projects.astro` |
| Styles | `src/styles/global.css` |

Every program fact comes from an official page listed in that program's `sources`. A fact set to `null` shows as "Not published — ask the program office" rather than a guess.

## Before publishing

- Fill in every **TODO** (shown as yellow dashed boxes on the site). Find them with `grep -rn TODO src`.
- Re-check dates, costs and deadlines against the source pages, then update `lastChecked` in `src/data/site.ts`.

## Hosting

The build is plain static files and works on GitHub Pages, Netlify, or any web server. If the site will live under a sub-path (e.g. `https://<user>.github.io/yale-som-cs/`), set `site` and `base` in `astro.config.mjs`.
