# Project memory

## Product intent & audience

- Personal portfolio website for Dias, a BSc Information Systems student at KBTU (SITE school).
- Purpose: showcase studies, skills, projects, and personality to recruiters/peers; trilingual audience via KK/RU/EN switcher (Kazakh default).
- Projects showcased: `news-app` (React) and `task-incident-tracker` (Python), linking to https://github.com/Dias-06.
- Hobbies featured: playing the Kazakh dombra, mobile gaming (with photos).

## Brand personality & voice

- Clean, personal, professional-but-friendly; content is localized in all three languages rather than machine-fallback English.

## Visual design & UX direction

- Semantic HTML5 single-page layout with anchored sections: `#about`, `#skills`, `#projects`, `#hobbies`, `#contact`, `#privacy`.
- Sticky navigation bar: section links, mobile menu, scroll-spy highlighting of current section, and a pill-style language switcher in the header.
- Language switching is instant (no reload); updates `<html lang>` and persists the user's choice.
- Contact form: client-side-only validation (name, valid email, subject, message length) with inline, localized error messages.
- Built with Vite + React, Tailwind classes, lucide-react icons; modules imported via `@/` alias.

## Decisions, constraints & rationale

- External translation files: `lang/kk.json`, `lang/ru.json`, `lang/en.json` loaded at runtime so copy can be edited without touching components.
- No backend/database: contact form and privacy notice explicitly state nothing is collected, stored, or sent.
- Privacy-first content rules (must hold across edits): no student ID, phone number, home address, grades, login details, or backend storage anywhere in the site.
- Kazakh is the default site language.
- Production build and typecheck verified clean after implementation.

## Open questions & assumptions

- Real photos for hobbies were fetched externally; sourcing/licensing of images may need confirmation for production.
- Contact form currently validates only in-browser; no submission endpoint — whether one will be added later is undecided.
- Language preference persistence mechanism (e.g., localStorage) is inferred from "choice is remembered"; confirm desired storage.