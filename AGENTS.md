# AGENTS.md

## Project Overview

**TenseMaster** — an interactive English grammar tenses learning app with Uzbek-language explanations. Built on TanStack Start and deployed on Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + inline CSS in component |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  components/
    TensesApp.tsx    # Main app: home grid, learn view, quiz — all in one file
  routes/
    __root.tsx       # Root shell: HTML wrapper, head metadata, CSS import
    index.tsx        # "/" route — mounts TensesApp
  styles.css         # Tailwind 4 import + base body styles
content-collections.ts  # Content Collections config (unused by main app)
netlify.toml            # Build + dev server config
vite.config.ts          # Vite + TanStack Start + Tailwind + Netlify plugins
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes live in `src/routes/`:
- `__root.tsx` — root layout wrapping all pages
- `index.tsx` — renders at `/`
- `api.*.ts` — server-side API routes

### Component Architecture

`TensesApp.tsx` is intentionally monolithic: all tense data, state management, and view rendering are co-located. This keeps the app simple and avoids unnecessary abstraction for a small, static-content application.

All CSS is inside a `<style>` block in the component to support per-tense dynamic color theming without external CSS-in-JS.

## Key Decisions

- **No backend or database**: all tenses content is static TypeScript data. No API calls needed.
- **Inline styles**: chosen for dynamic accent color theming (each tense has a unique color) without a CSS-in-JS library.
- **No Content Collections**: tenses are structured data, not editorial markdown — hardcoding in TS is simpler.
- **Quiz state is ephemeral**: scores are not persisted. If persistence is needed, use Netlify Blobs or `@netlify/database`.

## Development Commands

```bash
npm run dev      # Start dev server (port 3000, or 8888 via Netlify CLI)
npm run build    # Production build → dist/client
npm run preview  # Preview production build
```

## Conventions

- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files
- TypeScript strict mode; `@/` alias resolves to `src/`
- No comments unless the WHY is non-obvious

## Extending

- **Add tenses**: extend the `TENSES` array in `TensesApp.tsx` and add quiz entries in `generateQuiz()`.
- **Add language toggle**: wrap all UI strings in a translation map.
- **Persist scores**: read the `netlify-database` or `netlify-blobs` skill files in `.agents/skills/`.
