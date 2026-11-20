# Sana Ammar — Portfolio (SWE363 Assignment 3)

An interactive personal portfolio for **Sana Ammar**, a designer, researcher and
software builder. Assignment 1 was a static page; this version is a React
single-page app with an editorial, typography-driven layout, a carefully tuned
motion system, hand-drawn controls from the **drawably** UI library, and a live
reading shelf backed by a private Notion database.

> **Student:** Sana Ammar · **ID:** 202337790
> **Repository:** `202337790-SanaAmmar-assignment3`


**preview link:** [marvelous-llama-5a595b.netlify.app](https://marvelous-llama-5a595b.netlify.app/)

**Design constraints:** no gradients and no shadows — depth comes from the
hand-drawn **drawably** sketches, thin rules, spacing and hover tints.

---

##  Features

- **Live project search** — filter the project list as you type.
- **Category filter & sorting** — narrow by Mobile / Web / Design and reorder by
  featured, newest or title.
- **Expandable project rows** — show or hide extra detail per project.
- **Toolkit tabs** — switch Frontend / Mobile / Design with a hand-drawn tab row
  whose underline follows the active tab.
- **Light / dark theme** — remembered in `localStorage`, following your system
  preference on the first visit.
- **Time-based greeting** — the hero greets you according to the time of day.
- **Live reading shelf** — books pulled from a private Notion database through a
  Netlify Function; filter by Reading / Finished / Want to read.
- **Validated contact form** — checks name, email and message, then shows an
  animated confirmation.


## ✍️ Hand-drawn UI

Every control is a pen sketch from **[drawably](https://www.drawably.dev/)** —
the strokes are generated at load and gently "boil", and they re-sketch on hover.
They are themed to the site's ink colour through a few `--drawably-*` variables,
so they re-colour with the light/dark theme.

| UI element | drawably component |
| ---------- | ------------------ |
| Buttons (hero, clear, details, submit, back-to-top) | `DrawablyButton` |
| Search / name / email fields, message box, sort dropdown | `DrawablyInput`, `DrawablyTextarea`, `DrawablySelect` |
| Theme switch | `DrawablyToggle` |
| Category filter & toolkit switcher | `DrawablyTabs` |
| Project tags and year | `DrawablyBadge` |
| Empty state | `DrawablyCard` |
| Form success message | `DrawablyAlert` |
| Rules between sections | `DrawablyDivider` |
| Project and contact lists | `DrawablyList` |
| Nav and meta links | `DrawablyUnderline` |


##  Motion

Motion follows the *web-animation-design* principles (Emil Kowalski's course):
`ease-out` for entrances, `ease` for hover, `ease-in-out` for movement,
`opacity`/`transform` only, and sub-300 ms durations for interactions.

- Masked line-slide-up reveals for headings and the hero.
- Blur-in scroll reveals for blocks.
- Scroll-linked word-by-word reveal in the About text.
- Staggered rows, hover nudges and a sliding `→` on project rows.
- A giant footer name that rises letter by letter.
- A floating back-to-top button.
- Hand-drawn strokes that boil and re-sketch on hover (drawably).
- Everything respects `prefers-reduced-motion`, and hover-only effects are
  always shown on touch devices.

## Tech Stack

React 19 · Vite 8 · TypeScript · [drawably](https://www.drawably.dev/)
(hand-drawn controls) · plain CSS (custom properties, light/dark) ·
[Notion API](https://developers.notion.com/) via a Netlify Function

## Structure

```text
202337790-SanaAmmar-assignment3/
├── index.html
├── netlify/
│   └── functions/
│       └── books.mjs          Notion reading-list endpoint (/api/books)
├── src/
│   ├── main.tsx / App.tsx
│   ├── index.css / App.css
│   ├── components/            Header, About, Projects, Books, Stack, Contact,
│   │                          Footer, BackToTop, MaskedText, Reveal, WordsReveal
│   ├── data/                  projects.ts
│   ├── lib/                   books.ts (API types + validation),
│   │                          scroll.ts (reduced-motion-aware scrolling)
│   └── hooks/                 useBooks, useLocalStorage, useTheme,
│                              useRevealOnScroll, usePrefersReducedMotion
├── public/                    favicon.svg, poster originals + AVIF/WebP previews
├── docs/
│   ├── ai-usage-report.md
│   ├── technical-documentation.md
├── .env.example               Documented local environment variables
└── README.md
```

##  Run Locally

Requires **Node.js 22 or newer** and npm. The Notion SDK used by the Netlify
Function requires Node 22; Vite 8 also runs on Node 20.19+.

```bash
npm install      # install dependencies
cp .env.example .env   # then fill in your Notion credentials
npm run dev      # dev server with hot reload — http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
npm run lint     # ESLint checks
npm run typecheck # TypeScript project checks
```

### Notion reading list setup

The Reading section is powered by a **private Notion database** and a Netlify
Function at `/api/books`. Nothing from Notion is exposed except the fields shown
on the page: title, author, category, status, rating, and date.

1. Create an internal integration at
   <https://www.notion.so/my-integrations> and copy its token.
2. Open the **Book List** database in Notion → **⋯** → **Connections** → add
   your integration, so it can read the database.
3. Add the values to `.env` (never commit this file):

   ```dotenv
   NOTION_TOKEN=secret_your_integration_token
   NOTION_DB_ID=your_database_id
   # Optional if the database has multiple data sources:
   # NOTION_DATA_SOURCE_ID=your_data_source_id
   ```

4. Run `npm run dev`. Vite includes a dev-only middleware that calls the same
   `fetchBooks` helper as the Netlify Function, so the Reading section works
   locally without the Netlify CLI.
5. In production, add `NOTION_TOKEN` and `NOTION_DB_ID` (or
   `NOTION_DATA_SOURCE_ID`) to **Netlify → Site configuration → Environment
   variables**, then redeploy.



## 🌐 Live Deployment

The `dist/` folder from `npm run build` is a static site. The reading list also
needs the Netlify Function, so **Netlify** is the deployment target.

- **Netlify:** connect the repo; build command `npm run build`, output directory
  `dist`. `netlify.toml` publishes the site and bundles
  `netlify/functions/books.mjs`. Add the Notion environment variables in the
  Netlify dashboard before deploying.
- **GitHub Pages / other static hosts:** the site itself works, but `/api/books`
  will not; the Reading section will show its friendly error state. GitHub Pages
  also needs `base: '/repo-name/'` in `vite.config.ts` for project sub-paths.

After deploying, replace this line with the live URL:

> **Live demo:** 

## 🤖 AI Use (summary)

AI was used as a planning, coding, debugging and documentation assistant. The
primary tool was the **OpenCode AI coding agent (DeepSeek V4.1 Flash Free)**. It
helped produce the Assignment 3 specification, fix the Notion API integration,
build the Reading shelf, and update the technical documentation. All output was
reviewed, corrected and verified — see
**[`docs/ai-usage-report.md`](docs/ai-usage-report.md)** for the full usage log
and declaration. The evidence ZIP is submitted separately on Blackboard and is
not committed.

## 📚 Documentation

- [AI usage report](docs/ai-usage-report.md)
- [Technical documentation](docs/technical-documentation.md)

## ✅ Verification

- `npm run lint` → 0 errors, 0 warnings
- `npm run typecheck` → TypeScript project checks pass
- `npm run build` → production bundle generated
- `/api/books` tested against the Notion Book List database → 53 books returned
- Reading list loading, error, retry, and status-filter states checked
- Production bundle confirmed to include the drawably library
- Source and built CSS checked to contain **no gradients and no shadows**
