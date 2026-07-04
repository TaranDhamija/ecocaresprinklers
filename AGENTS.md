# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project overview
- Vite + React frontend with Tailwind styles, built as a **multi-page app** (not client-side routing).
- Lead capture is frontend-only. The consultation form opens WhatsApp with a pre-filled message so the visitor can send the request manually.

## Common commands
- Install dependencies:
  - `npm install`
- Run frontend dev server:
  - `npm run dev`
- Build production frontend bundle:
  - `npm run build`
- Preview built frontend:
  - `npm run preview`

## Tests and linting status
- No test runner is currently configured in `package.json` (no `test` script).
- No lint script is currently configured in `package.json` (no `lint` script).
- Because no test framework is wired yet, there is currently no supported "single test" command in this repo.

## Environment and runtime configuration
- No backend environment variables are required for the current frontend-only flow.

## Architecture map (big picture)
### Frontend page entry model
- Vite is configured with multiple HTML entrypoints in `vite.config.js` (`index.html`, `about.html`, `services.html`, and each service detail page under `services/*.html`).
- Each HTML file mounts a dedicated React entry module in `src/*-main.jsx`.
- Shared page chrome is centralized in `src/components/SiteFrame.jsx` (navbar, footer, and one-time session preloader).

### Frontend content composition
- Primary page containers:
  - `src/pages/HomePage.jsx`
  - `src/pages/AboutPage.jsx`
  - `src/pages/ServicesPage.jsx`
- Service detail pages (`src/pages/services/*.jsx`) are thin wrappers that select one `services` data object and render `src/components/ServiceDetail.jsx`.
- Most service copy/content is data-driven from `src/data/services.js`.

### Lead submission flow
1. UI form lives in `src/components/Contact.jsx`.
2. Form validates inputs locally, builds a WhatsApp message, and opens `https://wa.me/17782451919` with the message pre-filled.
