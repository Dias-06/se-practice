# AGENTS.md — Personal Portfolio Website (tsis-01/site)

Instructions for any coding assistant working in `tsis-01/site/`.

## Scope

- Build and maintain a responsive static personal portfolio website for Dias (BSc Information Systems student at KBTU SITE) hosted over HTTPS on `https://dias-tsis.freepage.cc`.
- Support three languages: Kazakh (`kk`), Russian (`ru`), and English (`en`), loading translations from `public/lang/kk.json`, `public/lang/ru.json`, and `public/lang/en.json`.
- Exclude any backend server, database, login system, analytics trackers, or private personal identifiers (no student ID, phone number, home address, grades, or official documents).

## Commands

- `npm install` — Install dependencies locally.
- `npm run dev` — Run local development server.
- `npm run build` — Run `tsc` and build static production assets into `dist/`.
- `npm run preview` — Preview built production bundle locally.

## Conventions

- Keep all UI strings separated into `public/lang/kk.json`, `public/lang/ru.json`, and `public/lang/en.json` with identical keys across all three files.
- Keep `base: './'` in `vite.config.ts` and fetch locales via `${import.meta.env.BASE_URL}lang/${lang}.json` so relative paths resolve reliably on shared static hosting.
- Use semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`), `rel="noopener noreferrer"` on external links, and descriptive `alt` text on all images.
- Never commit `node_modules/`, `dist/`, `.env`, or hosting credentials.

## Acceptance Criteria

- AC-01: About & Education and Skills sections display accurate KBTU Information Systems information with zero student ID or grades.
- AC-02: Projects section accurately presents `news-app` (React) and `task-incident-tracker` (Python) linking to `https://github.com/Dias-06`.
- AC-03: Switching between `KK`, `RU`, and `EN` updates all visible text, page `<title>`, and `<html lang>` in place without reloading or losing scroll position.
- AC-04: Layout adapts cleanly to `375x812` mobile and `1440x900` desktop viewports with zero horizontal overflow.
- AC-05: Contact form validates required inputs and email format on the client side in all three languages without exposing private owner contact details.
- AC-06: Zero private identifiers exist anywhere in source or deployed DOM, and the multilingual privacy notice is displayed.