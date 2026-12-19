# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server with HMR
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build locally
- `npm run lint` — run ESLint over the repo

There is no test setup in this project.

## Architecture

Single-page terminal-emulator portfolio. Everything renders from one component: `src/App.jsx` (`TerminalPortfolio`). `src/main.jsx` mounts it under `StrictMode`.

Most of the UI is **data-driven from one object**: `tabContent` in `App.jsx` maps each text tab (`About`, `Skills`, `Experience`, `Contact`) to an array of pre-formatted strings. Each string is rendered verbatim in a `whitespace-pre` div, so the ASCII art, `━` separator rules, `skillTree()` branches (`├──`/`└──`), and column alignment are load-bearing — edit the literal characters to change layout. To add or reorder tabs, update both the `TABS` array and the `tabContent` keys.

**`Projects` and `Blog` are the exceptions**: neither is in `tabContent` (Blog is described below). `Projects` renders from the structured `projects` array (module scope) and is special-cased in the content-area JSX (`activeTab === "Projects" ? … : …`). Each entry has `title`, `href`, `image`, and `lines` (the text still goes through `renderLine`), and renders as a two-column row — text on the left, a clickable preview card on the right that links to `href` in a new tab. Preview images live in `public/projects/*.svg` (placeholder browser-window mockups — replace with real screenshots); `image` is a `/projects/...` path. `.term-card` in `index.css` styles the card and its hover state.

**Routing**: no router library. `TABS` + `parsePath()` in `App.jsx` map the URL to a tab (`/` = About, `/skills`, …, `/blog`, `/blog/<slug>`); `navigate()` uses `history.pushState`, and a `popstate` listener handles back/forward. `vercel.json` rewrites every path except `admin/` and `uploads/` to `index.html` so deep links work in production.

**Blog**: posts are Markdown files with YAML front matter in `posts/` (repo root; file name = slug). `src/blog.js` loads them with `import.meta.glob(..., { query: "?raw" })`, parses front matter with `yaml`, hides `draft: true` posts outside `npm run dev`, and sorts newest first. `src/Blog.jsx` renders the `Blog` tab (`BlogList`, `BlogPost`) with `react-markdown` + `remark-gfm`; Markdown is styled by `.term-prose` in `index.css`. The shared `━` `rule` constant lives in `blog.js`.

**Blog admin**: `public/admin/` is a standalone Sveltia CMS page (loaded from unpkg, pinned to v5), configured by `public/admin/config.yml`. It signs in to GitHub and commits posts to `posts/` and uploads to `public/uploads/` on `main` (repo `thuyavan00/my-portfolio`). `main.jsx` redirects `/admin` to `/admin/index.html` because the SPA fallback would otherwise swallow it.

`renderLine()` colorizes each line by its *shape* (all-`━` rule, ends in `:`, all-caps, contains ` | `, URL/email) mapping to the `--accent`/`--label`/`--meta`/`--link` theme roles — so new copy is colored automatically if it follows those conventions.

## Styling

Tailwind CSS v4 via the `@tailwindcss/vite` plugin (`vite.config.js`). There is **no `tailwind.config.js`** — Tailwind is pulled in through `@import "tailwindcss";` at the top of `src/index.css`. Use utility classes directly in JSX.

**Theming**: colors are not hardcoded Tailwind classes. `THEMES` in `App.jsx` defines named palettes (Catppuccin Mocha/Latte, Classic, Dracula, Gruvbox, Nord, Tokyo Night — default is `DEFAULT_THEME`, Catppuccin Mocha; Latte is the light-background one). Each theme's fields are written as CSS custom properties onto the root element via the `themeVars` style object: `--bg`, `--border`, `--text`, `--muted`, `--tab-active-bg`, `--tab-active-text`, plus four content-color roles — `--accent` (ALL-CAPS headings), `--label` (`:`-terminated sub-labels), `--meta` (` | ` subtitle lines), `--link` (URLs/emails). The `.term-*` classes in `index.css` consume those variables (and provide `:hover` states Tailwind inline styles can't). **To recolor anything, edit the theme's fields or the `.term-*` rules — not the JSX.** To add a theme, add one entry to `THEMES` (every field is required). The choice persists to `localStorage` under `portfolio-theme`. The theme picker is the `Palette` (lucide-react) dropdown at the left of the tab bar.

`renderLine()` in `App.jsx` decides which content lines get the accent/label/meta/link colors by matching line *shape* (all-`━` rule, ends in `:`, all-caps, contains ` | `, etc.) rather than specific text — so new resume copy is colored automatically as long as it follows those conventions.

Below `@import` in `index.css`, the `.term-*` and `.terminal-scroll` rules are the only live CSS; everything else in that file is commented-out scaffold.

## Conventions

- ESLint flat config (`eslint.config.js`) treats unused vars as errors, but ignores names matching `^[A-Z_]` (constants / components).
- JS/JSX only — no TypeScript despite `@types/*` being present.
