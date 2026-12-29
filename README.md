# MobiGarage Admin

Use Node 22.22.2 or newer on the 22.x line, or Node 24.15+ on the 24.x line.

Run `npm ci` and then `npm start`. Vite prints the local URL.

## API configuration

Set `REACT_APP_DEV_BASE_URL` and `REACT_APP_PROD_BASE_URL` in .env.local with a trailing slash. Set `REACT_APP_PROD_ENV=TRUE` to use the production API. All REACT_APP_ variables are exposed to the browser.

## Checks and deployment

- `npm test` runs Vitest in watch mode during development.
- `npm run test:ci` runs the suite once.
- `npm run build` generates build/. Deploy that directory and configure the web server to serve index.html for client routes.

## Layout

The application has one entry point in src/index.jsx, one router in src/App.jsx and one TanStack Query client. Pages are grouped by feature in src/pages. Shared UI lives in src/components, and API hooks in src/services. Tests live in src/tests.

## List filters and pagination

Applied filters come from the URL. For example, /orders?status=0&search=123 restores the pending order search. Master filters accept comma-separated or repeated brand, model and spare parameters. Pagination stays in the query cache. Lists request cursor=0 and pagination=25 initially, then follow nextCursor until hasMore is false or the cursor is missing or repeated.
