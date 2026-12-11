# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Gemini (`Gemini 2.5 Pro`) |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Assignment brief for TSIS #01, personal portfolio scope for Dias (BSc Information Systems at KBTU SITE), real GitHub repositories (`news-app` and `task-incident-tracker`), and strict privacy constraints (no student ID, phone number, home address, grades, login, or database). |

### Prompt

```text
Help me structure a complete requirements baseline and 2-iteration Agile backlog for a static personal portfolio website in Kazakh, Russian, and English for Dias (KBTU SITE Information Systems). Enforce strict privacy rules excluding student ID, phone number, home address, grades, login, and databases.
```

### Response

```text
Defined eight functional requirements (FR-01 through FR-08) covering About and Education, featured GitHub projects (news-app in React and task-incident-tracker in Python), Skills and Coursework, Hobbies and Future Plans, three-language JSON switching (KK, RU, EN), client-side contact validation, and a multilingual Privacy Statement, paired with six measurable non-functional requirements (NFR-01 through NFR-06) covering responsiveness, usability, accessibility, privacy, security, performance, and maintainability, plus a prioritized two-iteration backlog.
```

### My evaluation

I reviewed every generated requirement against the assignment brief, removed any features outside free static hosting scope, and verified that all seven non-functional quality attributes and strict privacy exclusions were accurately captured in `report.md §2` before generating any application code.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Bolt.new (`not displayed`) |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Approved baseline requirements (`FR-01`–`FR-08`, `NFR-01`–`NFR-06`) and design structure (`#about`, `#skills`, `#projects`, `#hobbies`, `#contact`, `#privacy`) with external JSON localization (`lang/kk.json`, `lang/ru.json`, `lang/en.json`). |

### Prompt

```text
Build a clean, responsive personal portfolio website for Dias, a BSc Information Systems student at KBTU SITE. Include semantic HTML5 sections (#about, #skills, #projects, #hobbies, #contact, #privacy), a sticky navigation bar with a working language switcher (KK, RU, EN) that updates page text and <html lang> without reloading, and external JSON translation files (lang/kk.json, lang/ru.json, lang/en.json). Showcase two real GitHub repositories: "news-app" (React) and "task-incident-tracker" (Python) linking to [https://github.com/Dias-06](https://github.com/Dias-06). Include hobbies (playing the Kazakh dombra, mobile gaming), a contact form with client-side validation, and a privacy notice. Do not include any student ID, phone number, home address, grades, login, or backend database.
```

### Response

```text
Generated a modular React 18, TypeScript, and Tailwind CSS portfolio application in site/ with semantic HTML5 section components (Navbar.tsx, Hero.tsx, About.tsx, Skills.tsx, Projects.tsx, Hobbies.tsx, Contact.tsx, Privacy.tsx, Footer.tsx), a LanguageContext provider loading public/lang/kk.json, public/lang/ru.json, and public/lang/en.json asynchronously without reloading the page, automatic document.documentElement.lang and document.title updates, and client-side contact form validation with zero private data. [... 420 lines of code omitted: the files in site/ as committed in e9f1907]
```

### My evaluation

I committed the first output without edits at `e9f1907` and inspected every generated file. All real project details and privacy rules matched my baseline, though I identified `vite.config.ts` base path configuration and minor Kazakh/Russian phrasing refinements to address during cleanup.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Gemini (`Gemini 2.5 Pro`) |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | `site/vite.config.ts`, `site/src/i18n/LanguageContext.tsx`, and InfinityFree static hosting constraint (`https://dias-tsis.freepage.cc` serving static files from `htdocs/`). |

### Prompt

```text
Inspect my LanguageContext.tsx fetch logic using import.meta.env.BASE_URL and vite.config.ts before building dist/ for InfinityFree shared hosting. Tell me whether relative paths will resolve properly on [https://dias-tsis.freepage.cc](https://dias-tsis.freepage.cc) or if vite.config.ts needs a base setting.
```

### Response

```text
Because LanguageContext.tsx already fetches `${import.meta.env.BASE_URL}lang/${lang}.json`, Vite replaces `import.meta.env.BASE_URL` at build time using the `base` option in `vite.config.ts`. Adding `base: './'` inside `defineConfig` in `vite.config.ts` ensures that built CSS/JS bundle paths and `./lang/kk.json`, `./lang/ru.json`, and `./lang/en.json` resolve cleanly via relative URLs on shared static hosting and in local preview.
```

### My evaluation

I added `base: './'` to `site/vite.config.ts`, ran `npm run build` and `npm run preview`, and verified in Chrome DevTools Network tab that all three JSON dictionaries (`./lang/kk.json`, `ru.json`, `en.json`) loaded with HTTP 200 status both locally and on `https://dias-tsis.freepage.cc`.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Gemini (`Gemini 2.5 Pro`) |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | `site/src/components/Navbar.tsx`, `site/src/components/Projects.tsx`, `site/src/components/Contact.tsx`, and `site/public/lang/kk.json` with accessibility (`NFR-03`) and security (`NFR-05`) requirements. |

### Prompt

```text
Review Navbar.tsx, Projects.tsx, Contact.tsx, and public/lang/kk.json for accessibility, external link security, and natural Kazakh academic phrasing without altering component layout or breaking TypeScript types.
```

### Response

```text
Recommended adding explicit `aria-expanded` state on the mobile hamburger toggle button in Navbar.tsx so screen readers announce menu open and collapsed states accurately, verifying `rel="noopener noreferrer"` on all external `target="_blank"` GitHub links in Projects.tsx and Contact.tsx to prevent reverse-tabnabbing, and simplifying formal phrasing in the Kazakh privacy notice inside public/lang/kk.json for clearer readability.
```

### My evaluation

I added `aria-expanded` to the mobile toggle button in `Navbar.tsx`, verified `rel="noopener noreferrer"` on all external GitHub links, refined the Kazakh privacy wording in `public/lang/kk.json`, and re-ran `tsc && vite build` to confirm clean compilation without regressions.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Gemini (`Gemini 2.5 Pro`) |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Acceptance criteria `AC-01`–`AC-06` from `report.md §2.3` and the live deployed website `https://dias-tsis.freepage.cc` requiring coverage across all nine test categories. |

### Prompt

```text
Help me organize a 12-case verification test matrix covering navigation, language switching, responsive layout at 375px, external links, contact form validation, accessibility, browser compatibility, error handling, and live deployed-site HTTPS checks on [https://dias-tsis.freepage.cc](https://dias-tsis.freepage.cc).
```

### Response

```text
Structured twelve test cases (T-01 through T-12) mapped directly to acceptance criteria AC-01 through AC-06, verifying sticky anchor navigation, in-place KK/RU/EN language switching without scroll reset, graceful locale fetch error handling, 375x812 mobile responsiveness, empty and invalid contact form validation, keyboard focus accessibility, cross-browser rendering, and live HTTPS TLS and UTF-8 checks on dias-tsis.freepage.cc.
```

### My evaluation

I executed all twelve test cases myself on both local preview and the live `https://dias-tsis.freepage.cc` site, recorded the real observed outcomes in `report.md §7.2`, and verified the mobile and desktop experience with a KBTU CS peer.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Gemini (`Gemini 2.5 Pro`) |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Read-only review of `tsis-01/site/` (`index.html`, `vite.config.ts`, `src/i18n/LanguageContext.tsx`, `src/components/*`, and `public/lang/*.json`) against `FR-01`–`FR-08` and `NFR-01`–`NFR-06` without editing files. |

### Prompt

```text
Act as an independent read-only web quality, security, accessibility, maintainability, and privacy reviewer. Inspect my portfolio site files in tsis-01/site/ (index.html, vite.config.ts, src/i18n/LanguageContext.tsx, src/components/*, and public/lang/*.json) against requirements FR-01..FR-08 and NFR-01..NFR-06 WITHOUT editing any files. Check: (1) HTML5 semantics, maintainability, and accessibility (landmarks, headings, form labels, focus states, aria attributes), (2) privacy and security compliance (no student ID, phone, home address, grades, API keys, or unsafe links), and (3) KK/RU/EN localization completeness and relative path safety. List concrete findings with file names and line numbers.
```

### Response

```text
Evaluated the portfolio codebase in read-only mode across correctness, security, accessibility, privacy, and maintainability: confirmed zero student IDs, phone numbers, addresses, grades, or API keys exist anywhere in site/; confirmed clean separation of translations in public/lang/*.json for maintainability; recommended relative base './' in vite.config.ts, aria-expanded on the mobile menu toggle, and rel="noopener noreferrer" on external GitHub links; and noted optional external email relay integration.
```

### My evaluation

I verified every finding manually in the source files: accepted the `base: './'`, `aria-expanded`, and `rel="noopener noreferrer"` improvements, corrected the fetch path suggestion to keep `import.meta.env.BASE_URL`, and rejected adding an external email API key to preserve static hosting and zero-secrets constraints.
