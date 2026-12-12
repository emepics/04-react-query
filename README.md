# Paginated Movie Search

Search TMDB by title. TanStack Query caches each query and page. React Paginate resets to page one on a new search. Select a movie to view its overview, release date and rating. Close the dialog with Escape, the backdrop or the close button.

## Implementation

React Form Actions validate the query. Axios cancels superseded requests. React Hot Toast handles empty queries and empty results. A React portal renders details and restores scrolling on cleanup. Built with TypeScript, Vite, modern-normalize and [GoIT CSS Modules](https://github.com/goitacademy/react-movies-styles).

## Setup

1. Use Node.js 22.12+ and run `npm ci`.
2. Set `TMDB_TOKEN` on Vercel to a TMDB API Read Access Token without the Bearer prefix. For local testing use an untracked `.env.local`.
3. Run `npx vercel dev` to serve both the UI and `/api/movies`. Plain Vite dev and preview only serve the frontend.
4. Run `npm run lint` and `npm run build` to lint, type-check and build the UI.

## Token handling

This deployment differs from the course example. Instead of embedding `VITE_TMDB_TOKEN` in the client, the Vercel function adds the authorization header on the server. The public endpoint accepts only movie searches.

## Credits

[Roman Havryliuk](https://github.com/emepics). This product uses the TMDB API but is not endorsed or certified by TMDB.
