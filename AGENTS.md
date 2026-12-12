# AGENTS.md

Static book-style site about the history of UNICA (Ciego de Ávila). No build step, no package manager, no tests, no linter. Pure HTML/CSS/JS with local fonts; must work fully offline.

## Run / verify

- Serve the root with any static server, e.g. `python3 -m http.server 8000`, then open `index.html`.
- Verify changes in a browser at two widths: `> 768px` (two-page spread) and `<= 768px` (single page).
- There is no automated check; manual browser verification is the only validation.

## Key architecture

- `index.html` is the single entrypoint (shell). Book content lives in `data/*.js` (one file per part; each face object has an explicit `face` index 0–59); `assets/js/render.js` builds sheets/faces/TOC/tabs from that data, and `assets/js/book.js` handles navigation.
- The book is a sequence of `.sheet` sections, each holding two `.face` `<article>`s. Faces are globally numbered by `data-face` (0–9).
- Face indices are explicit in `data/` (`face: 0`–`59`); the renderer derives sheets, TOC page numbers, and edge tabs from them, so adding/removing/reordering faces means editing the data (keep indices contiguous 0..59). `goToFace(2)` still targets the index; `Math.ceil(face/2)` maps a face to a sheet on desktop.
- Desktop shows a spread (`currentSheet * 2 - 1` / `* 2`); mobile shows one face. `book.js` manages visibility, `inert`, `aria-hidden`, flip lock (560 ms, 0 with `prefers-reduced-motion`), keyboard arrows, and touch swipe.
- CSS is split by role: `tokens.css` (5-color palette + local `@font-face`), `book.css` (3D geometry/layout), `pages.css` (page typography, article components, archive slots, timeline, TOC). Breakpoint is `768px`.

## Content consistency

- All visible UI text is Spanish (`<html lang="es">`). Keep it Spanish.
- Historical facts live in `data/` (canonical facts in `data/libro.js` meta; narrative in chapter files). Keep these facts consistent everywhere: ISACA opened 18 Sep 1978; UNICA constituted 27 Nov 1996; campus at Carretera de Morón km 9½; motto “Sacrificio, estudio y responsabilidad”. This edition has no quiz or interactive map.
- Do not add CDN links, remote fonts, or network requests; the project is dependency-free and offline-first. Fonts live in `assets/fonts/`.
- `assets/img/archivo/` is intentionally empty (`.gitkeep`) for verified archive photos.

## Knowledge base

- `Base de conocimientos  Historia de la UNICA (1978–2026).md` (repo root) is the local research knowledge base and is intentionally **gitignored**: consult it before editing historical content; do not commit or publish it.
- It ranks sources and flags uncertainty: data marked ⚠ is contradictory or unverified. Never present ⚠ data as fact.
- Known discrepancies to respect rather than silently "fix": 1996 status change is 27 Nov (EcuRed) vs 29 Nov (Juventud Rebelde, one thesis paragraph); the "Máximo Gómez Báez" name is dated 2007 by a single 2015 thesis; the 2014 fusion is 3 entities in Acuerdo 7599 vs 4 centers in Cubadebate. The site currently uses 18 Sep 1978, 27 Nov 1996, Carretera de Morón km 9½, and the motto.
- Only publish verified facts, and keep the copies in `data/` in sync (meta in `data/libro.js`, narrative in chapter files).

## Conventions

- `.agents/skills/` contains installed skills (`accessibility`, `frontend-design`, `seo`), tracked in `skills-lock.json`. Load the relevant one for UI/a11y/SEO work.
