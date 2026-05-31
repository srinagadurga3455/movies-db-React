# My First React App — Movies

Concise guide for running and understanding this Vite + React movie-search app.

Summary:
- Small SPA that lists trending movies and lets you search TMDB (The Movie Database) from the browser.

Prerequisites
- Node.js 16+ (or compatible LTS)
- npm

Quickstart

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Available npm scripts
- `dev` — start Vite dev server
- `build` — create production build
- `preview` — serve the production build locally

Environment variables

Create a `.env` file in the project root or set environment variables in your shell. Required:

- `VITE_TMDB_API_KEY` — your TMDB API key

Optional:

- `VITE_TMDB_BASE_URL` — TMDB base URL (defaults to the official API)

Example `.env` (do NOT commit this file):

```env
VITE_TMDB_API_KEY=your_api_key_here
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
```

Project layout (important files)

- `src/main.jsx` — React entry point
- `src/App.jsx` — top-level component (renders the Movies page)
- `src/index.css` — global styles (dark-blue background)
- `src/Movies/` — core module
  - `pages/MoviesPage.jsx` — page + state (search, debounce, caching)
  - `api/` — small fetch helpers (search/trending)
  - `components/` — `MovieCard`, `Search`, `OpeningLogo`
  - `css/` — module styles (App.css, MoviesPage.css)
  - `assets/` — image URLs and fallbacks

Notes & tips

- API helper naming: some files use a `use` prefix but are not React hooks. Consider renaming to `get...` or `search...` for clarity.
- Styles are scoped under `src/Movies/css` — tweak these to change theme colors or layout.
- If search returns no results, check your API key and quota.

Troubleshooting

- Blank page or compilation errors: run `npm run dev` and inspect terminal output.
- API failures: verify `VITE_TMDB_API_KEY` is set and valid.

Contributing

- Open a PR with a clear description and run `npm run build` to ensure nothing breaks.

Contact / Next steps

- Tell me if you want a short screenshots gallery, sample `.env.example`, or a CONTRIBUTING.md added.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
