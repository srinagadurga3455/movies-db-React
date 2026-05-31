# Movies Module

This folder contains the main movie-search UI and API helpers.

Contents:

- `pages/MoviesPage.jsx` — container that handles search, debounce, caching, and renders movie cards.
- `api/` — small fetch helpers used by the page (e.g., `useGetTrendingMovies.js`, `useGetMovie.js`).
- `components/` — `MovieCard.jsx`, `OpeningLogo.jsx`, `Search.jsx` and other presentational pieces.
- `css/` — module CSS files. `App.css` and `MoviesPage.css` live here (dark-blue theme).
- `assets/` — image URLs and fallback assets used by the UI.

Usage notes:

- To change theme colors, edit the files in `src/Movies/css`.
- API key is read via `import.meta.env.VITE_TMDB_API_KEY`.
- Some API files are named with a `use` prefix but are not React hooks; consider renaming (e.g. `getTrendingMovies.js`).
