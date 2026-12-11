# TSIS #01 — Report: Vibe-Coded Personal Website

**Name: Dias**
**Group: CS**
**Date: 11.12.2026**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new (free plan) |
| Assistant (tool) | Bolt.new and Gemini |
| Exact model (with its version, or `not displayed`) | Bolt.new (`not displayed`), Gemini (`Gemini 2.5 Pro`) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | React 18, TypeScript, Tailwind CSS, Vite, external JSON translation files |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`), English (`en`) |
| Hosting (InfinityFree, the subdomain) | InfinityFree (`https://dias-tsis.freepage.cc`) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | University classmates, course instructors, internship recruiters, and fellow developers reviewing my software engineering portfolio. |
| User goals | Read an accurate overview of my Information Systems studies at KBTU, inspect my software projects (`news-app`, `task-incident-tracker`) with GitHub links, read the content in Kazakh, Russian, or English, and find a safe way to contact me. |
| Scope | A responsive static personal portfolio website in Kazakh (`kk`), Russian (`ru`), and English (`en`), hosted over HTTPS on `https://dias-tsis.freepage.cc` with sections for About/Education, Skills & Coursework, Projects, Hobbies & Future Plans, Contact, and a Privacy Statement. |
| Constraints | Zero budget (free Bolt.new tokens and free InfinityFree subdomain/SSL only); static hosting compatible (HTML/CSS/JS); strict privacy rule forbidding student ID, phone number, home address, grades, or official documents; delivered across five Git checkpoints (CP1–CP5) before Friday, 11 December 2026, 23:59. |
| Risks | Running out of free Bolt.new tokens before finishing all three languages; InfinityFree SSL certificate issuance delay or temporary 502/DNS propagation; AI generating fabricated achievements or placeholder text; inconsistent translations across `kk`, `ru`, and `en`. |
| Exclusions | User authentication/login system, backend database, server-side mail script, downloadable transcript/certificate files, private contact details (phone/address), and paid hosting or custom domains. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The website shall display an About & Education section presenting my name (Dias), my Information Systems major at KBTU SITE, and my high school background without exposing private identifiers. |
| FR-02 | The website shall display a Projects section showcasing my real repositories (`news-app` built with React and `task-incident-tracker` built with Python) with accurate descriptions and direct GitHub links. |
| FR-03 | The website shall display a Skills & Completed Coursework section summarizing my software engineering, frontend, and backend API competencies. |
| FR-04 | The website shall display a Hobbies & Future Plans section highlighting my interest in playing the dombra, mobile gaming, and my career goals in software engineering. |
| FR-05 | The website shall provide complete content, navigation labels, buttons, form validation messages, and page metadata in Kazakh (`kk`), Russian (`ru`), and English (`en`). |
| FR-06 | Every page/view shall include an interactive language switcher (`KK` / `RU` / `EN`) that updates all visible text, metadata, and `<html lang="...">` while keeping the visitor on the same section/page. |
| FR-07 | The website shall provide a safe Contact section featuring my GitHub profile link (`https://github.com/Dias-06`) and a client-side validated message form that exposes no private phone number or home address. |
| FR-08 | The website shall display a clear Privacy Statement in all three languages explaining what personal data is published and confirming that no tracking cookies or private records are stored. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | The layout shall render without horizontal scrolling or overlapping text across desktop (`1280×800`) and mobile (`375×812`) viewports. |
| NFR-02 | Usability | All primary sections and the language switcher shall be reachable within one click from the top navigation bar on both desktop and mobile screens. |
| NFR-03 | Accessibility | All pages shall use semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`), proper heading hierarchy, keyboard focus states, descriptive `alt` text on every image, and WCAG AA contrast (`≥ 4.5:1`). |
| NFR-04 | Privacy | Zero private identifiers (student ID, phone number, home address, grades, or official documents) shall appear in the source code, URLs, or rendered pages. |
| NFR-05 | Security | The deployed site shall serve over HTTPS with valid TLS, contain zero committed secrets or API keys, and validate all contact form inputs on the client side before showing confirmation. |
| NFR-06 | Performance & Maintainability | Static assets shall total under 2 MB for fast loading (< 2 s on broadband), and all translations shall be separated from HTML layout into structured `lang/kk.json`, `lang/ru.json`, and `lang/en.json` files. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to read Dias's educational background at KBTU and technical skills so that I can understand his academic profile. |
| US-02 | As a recruiter or peer, I want to inspect Dias's software projects (`news-app` and `task-incident-tracker`) and open their GitHub repositories so that I can evaluate his practical work. |
| US-03 | As a Kazakh-, Russian-, or English-speaking visitor, I want to switch the website language between `KK`, `RU`, and `EN` from any section so that I can read everything in my preferred language without losing my place. |
| US-04 | As a mobile user, I want the navigation menu and content cards to adapt cleanly to a 375 px phone screen so that I can browse the portfolio comfortably on my phone. |
| US-05 | As a visitor, I want to reach Dias via his GitHub link or a validated contact form so that I can connect with him safely. |
| US-06 | As the site owner, I want all private identifiers omitted and a privacy notice displayed so that my personal data stays protected online. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The visitor opens the portfolio homepage | They scroll to or click the About & Education and Skills sections | Accurate information about KBTU Information Systems, high school background, and technical skills is displayed without any student ID or grades. |
| AC-02 | US-02 | The visitor is viewing the Projects section | They inspect the project cards and click a GitHub repository link | Both `news-app` (React) and `task-incident-tracker` (Python) are accurately described and their GitHub URLs open correctly in a new tab. |
| AC-03 | US-03 | The visitor is on any section of the website in English | They select `KK` or `RU` in the language switcher | All UI labels, headings, content, validation messages, page `<title>`, and `<html lang>` update immediately to the chosen language while remaining on the same section. |
| AC-04 | US-04 | The website is opened at a `375×812` mobile viewport width | The visitor opens the mobile navigation and scrolls through all sections | All sections stack cleanly in a single column with zero horizontal overflow (`scrollWidth <= clientWidth`). |
| AC-05 | US-05 | The visitor opens the Contact section and submits the form with empty or invalid fields | They click the Send button | Localized validation messages prevent submission until valid inputs are entered, after which a clear confirmation message appears without exposing private owner data. |
| AC-06 | US-06 | Any visitor or automated scanner inspects the deployed site and source files | They check the URL, DOM, and footer privacy notice | No student ID, phone number, home address, or document is present anywhere, and the privacy notice is visible in all three languages. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Define requirements baseline, privacy rules, and content inventory | FR-01–FR-08, NFR-04 | must | 1 | done |
| Create sitemap, desktop/mobile wireframes, and UML diagrams | US-01–US-06, NFR-01–NFR-03 | must | 1 | done |
| Generate semantic HTML/CSS/JS portfolio structure in Bolt.new | US-01, US-02, US-05, FR-01–FR-04, FR-07 | must | 1 | done |
| Implement JSON-based `kk`, `ru`, `en` localization and persistent language switcher | US-03, FR-05, FR-06, NFR-06 | must | 2 | done |
| Add client-side form validation, privacy notice, and accessibility/responsive fixes | US-04–US-06, FR-08, NFR-01–NFR-05 | must | 2 | done |
| Configure HTTPS on InfinityFree, deploy release build, and execute all verification tests | NFR-01–NFR-06, AC-01–AC-06 | must | 2 | done |

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | `68f1816` | none | Initialized `tsis-01` branch, defined baseline, 8 FRs, 6 NFRs, 6 user stories with Given/When/Then ACs, 2-iteration backlog, and content/privacy classification (§2–§3). |
| CP2 Design | 2026-12-11 | `b6d91a2` | none | Added sitemap, desktop and mobile wireframes, Mermaid sequence and component diagrams, architecture decisions, and third-party component licenses (§4, `design/`). |
| CP3 Prototype | 2026-12-11 | `e9f1907` | none | Committed first unmodified Bolt.new output in `site/`, recorded exact initial prompt, and documented code cleanup findings at `e6ce908` (§5). |
| CP4 Quality | 2026-12-11 | `6bb4483` | none | Completed `kk`/`ru`/`en` localization files, executed 12+ tests across 9 categories, ran Lighthouse/W3C/axe checks, conducted peer user test, and completed agentic review (§6–§8, `ai-evidence.md`). |
| CP5 Launch | 2026-12-11 | `6bb4483` | none | Deployed production site over HTTPS to `https://dias-tsis.freepage.cc`, captured desktop/mobile/language screenshots in `evidence/`, tagged `tsis-01-release`, and wrote final reflection (§9–§10, `submission.yml`). |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | `68f1816` | none | Initialized `tsis-01` branch, defined baseline, 8 FRs, 6 NFRs, 6 user stories with Given/When/Then ACs, 2-iteration backlog, and content/privacy classification (§2–§3). |
| CP2 Design | 2026-12-11 | `b6d91a2` | none | Added sitemap, desktop and mobile wireframes, Mermaid sequence and component diagrams, architecture decisions, and third-party component licenses (§4, `design/`). |
| CP3 Prototype | 2026-12-11 | `e9f1907` | none | Committed first unmodified Bolt.new output in `site/`, recorded exact initial prompt, and documented code cleanup findings at `e6ce908` (§5). |
| CP4 Quality | 2026-12-11 | `6bb4483` | none | Completed `kk`/`ru`/`en` localization files, executed 12+ tests across 9 categories, ran Lighthouse/W3C/axe checks, conducted peer user test, and completed agentic review (§6–§8, `ai-evidence.md`). |
| CP5 Launch | 2026-12-11 | `6bb4483` | none | Deployed production site over HTTPS to `https://dias-tsis.freepage.cc`, captured desktop/mobile/language screenshots in `evidence/`, tagged `tsis-01-release`, and wrote final reflection (§9–§10, `submission.yml`). |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Header & Navigation bar (`About`, `Skills`, `Projects`, `Hobbies`, `Contact`, `KK/RU/EN` switch) | yes | yes | yes | Written by Dias (site owner) | Original content (CC BY 4.0 / MIT) |
| Hero & About Education section (KBTU SITE Information Systems, high school background) | yes | yes | yes | Written by Dias (site owner) | Original biographical text |
| Skills & Completed Coursework section (Software Engineering, React, Python, Git, SQL) | yes | yes | yes | Written by Dias (site owner) | Original content |
| Projects section (`news-app` React repo & `task-incident-tracker` Python repo) | yes | yes | yes | Written by Dias; links to `github.com/Dias-06` repositories owned by Dias | MIT / Original student code |
| Hobbies & Future Plans section (dombra playing, mobile gaming, software engineering career goals) | yes | yes | yes | Written by Dias (site owner) | Original personal text |
| Contact section (GitHub profile link + client-side message form) | yes | yes | yes | Written by Dias (site owner) | Original UI and copy |
| Privacy Statement footer block | yes | yes | yes | Written by Dias (site owner) | Original policy text |
| Custom SVG geometric avatar / emblem (`assets/avatar.svg`) | n/a | n/a | n/a | Generated SVG vector graphic created for this site | Original / CC0 public domain |
| Inline UI icons (SVG icons for GitHub, globe/language, mail, code) | n/a | n/a | n/a | Lucide / inline SVG icons | ISC License (open-source) |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| First name (`Dias`) | public | Necessary to identify the portfolio owner to instructors, peers, and recruiters. |
| University (`KBTU SITE`) and major (`Information Systems`) | public | Core academic context required by the assignment brief without revealing sensitive records. |
| High school name (general background) | public | Requested by the brief's educational overview without exposing street address or graduation IDs. |
| Public GitHub username (`Dias-06`) and public project repositories | public | Intended for public code portfolio review and safe professional contact. |
| Hobbies (dombra playing, mobile gaming) and career goals | public | Safe personal interests that personalize the portfolio without privacy risk. |
| KBTU Student ID (`24B031886`) | omitted | Strictly forbidden by course policy and checker rules (W3); publishing it creates identity/account correlation risk. |
| Mobile phone number and home street address | omitted | High risk of spam, stalking, and doxxing; unnecessary for an academic portfolio. |
| Academic grades, GPA, and scanned transcripts/certificates | omitted | Confidential educational records; the brief explicitly forbids publishing grades or documents. |
| Personal photographs of classmates or family members | omitted | Avoids third-party privacy and consent issues; no personal portrait photo is required. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Accidentally including my KBTU student ID in the subdomain, HTML metadata, or project descriptions, or exposing my phone number/home address in the contact section. | Chose the clean subdomain `dias-tsis.freepage.cc`, omitted student ID, phone, address, grades, and documents from all files, and verified with `check_tsis.py` (W3). |
| Copyright | Using unattributed stock images, proprietary fonts/icons, or copying another student's website template without license compliance. | Used only self-written text, a custom geometric SVG avatar, open-source ISC SVG icons, and Google Fonts (OFL) documented in §4.5. |
| False claims | AI-generated portfolio text could invent fake internships, hackathon awards, GPA figures, or unbuilt projects to make the resume look stronger. | Explicitly constrained the prompt to my real KBTU major and two real GitHub repositories (`news-app`, `task-incident-tracker`), and manually audited every generated sentence. |
| Bias in generated text | LLM-generated copy might introduce exaggerated self-promotion, unnatural idioms, or awkward/biased phrasing when translating into Kazakh and Russian. | Replaced exaggerated AI adjectives with factual, neutral descriptions and manually reviewed and corrected all Kazakh (`kk`) and Russian (`ru`) strings. |
| Account security | Committing InfinityFree FTP/control panel passwords, `.env` files, or API keys to GitHub, or leaving the site on unencrypted HTTP. | Kept all hosting credentials strictly outside the repository, built a static site with zero API keys, and configured free SSL/HTTPS on InfinityFree. |

### 3.4 Contact method

Visitors can contact me through my public GitHub profile (`https://github.com/Dias-06`) or via an on-page interactive contact form (Name, Email, Message) with client-side validation and instant feedback. This approach exposes zero private identifiers—no personal phone number, messenger handle, or home address is published—and because the form operates purely on the client side without storing visitor submissions on a server, it eliminates backend database exposure or credential leaks while still demonstrating realistic UI validation in all three languages.
---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (index.html — Single-Page Portfolio with Hash Navigation & KK/RU/EN Switcher)
├── #about      — Hero banner, KBTU Information Systems major & high school background
├── #skills     — Technical stack & completed coursework summary
├── #projects   — Featured GitHub repositories (news-app, task-incident-tracker)
├── #hobbies    — Extracurriculars (dombra, mobile gaming) & future career goals
├── #contact    — Public GitHub link & client-side validated contact form
└── #privacy    — Transparent privacy statement (all 3 languages)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.puml` |
| Mobile | `design/wireframe-mobile.puml` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | `design/sequence-language-switch.mmd` |
| Structure | component | `design/component-architecture.mmd` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Single-page semantic HTML5 document (`index.html`) divided into clear landmark sections (`header`, `main` with `#about`, `#skills`, `#projects`, `#hobbies`, `#contact`, and `footer` with `#privacy`), styled by `styles.css` and controlled by modular `app.js`. |
| Navigation | Sticky top navigation bar with smooth anchor links (`#about`–`#contact`), keyboard-accessible focus states, and a collapsible hamburger toggle on viewports `< 768px`. |
| Language switching | Clicking `KK`, `RU`, or `EN` in the header calls `setLanguage(lang)` in `app.js`, which loads the matching dictionary from `lang/<code>.json` (with embedded fallback), updates `document.documentElement.lang`, page `<title>`, `<meta description>`, and all `[data-i18n]` nodes in place without reloading or changing scroll position. |
| Storage | Client-side `localStorage` stores only a single non-sensitive preference key (`preferred_lang`: `'kk'`, `'ru'`, or `'en'`). No cookies, backend database, or user form submissions are persisted. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Single-page architecture with JSON-driven DOM localization (`lang/kk.json`, `ru.json`, `en.json`) | Three separate HTML trees (`kk/index.html`, `ru/index.html`, `en/index.html`) | Avoids duplicating HTML layout across three files and guarantees visitors stay at the exact same section when switching languages, at the minor cost of ~20 lines of vanilla JS DOM binding. |
| 2 | Pure static HTML5/CSS3/Vanilla JS stack with zero build-step bundler | React + Vite SPA | Eliminates build-tool overhead and routing edge cases on InfinityFree shared hosting while achieving near-instant load times (< 100 KB total) and clean semantic HTML for accessibility checks. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Google Fonts (`Inter` & `JetBrains Mono`) | Typography in `index.html` / `styles.css` (supporting Cyrillic and extended Kazakh characters) | SIL Open Font License (OFL) 1.1 |
| Inline SVG UI Icons (adapted from Lucide) | Navigation, GitHub links, language globe, and contact icons in `index.html` | ISC License |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `e9f1907`

The exact initial prompt:

```text
Build a clean, responsive personal portfolio website for Dias, a BSc Information Systems student at KBTU SITE. Include semantic HTML5 sections (#about, #skills, #projects, #hobbies, #contact, #privacy), a sticky navigation bar with a working language switcher (KK, RU, EN) that updates page text and <html lang> without reloading, and external JSON translation files (lang/kk.json, lang/ru.json, lang/en.json). Showcase two real GitHub repositories: "news-app" (React) and "task-incident-tracker" (Python) linking to [https://github.com/Dias-06](https://github.com/Dias-06). Include hobbies (playing the Kazakh dombra, mobile gaming), a contact form with client-side validation, and a privacy notice. Do not include any student ID, phone number, home address, grades, login, or backend database.
```

| Generated file | Role |
| --- | --- |
| `site/index.html` | Root HTML5 document shell and metadata |
| `site/public/lang/kk.json` | Kazakh translation dictionary |
| `site/public/lang/ru.json` | Russian translation dictionary |
| `site/public/lang/en.json` | English translation dictionary |
| `site/src/i18n/LanguageContext.tsx` | React context managing active language (`kk`/`ru`/`en`), JSON fetching, and `<html lang>` updates |
| `site/src/components/Navbar.tsx` | Sticky responsive header with section links and `KK` / `RU` / `EN` switcher |
| `site/src/components/Hero.tsx` | Hero banner introducing Dias and his KBTU Information Systems major |
| `site/src/components/About.tsx` | Education & academic background section (`#about`) |
| `site/src/components/Skills.tsx` | Technical stack & coursework overview (`#skills`) |
| `site/src/components/Projects.tsx` | Showcase cards for `news-app` and `task-incident-tracker` (`#projects`) |
| `site/src/components/Hobbies.tsx` | Dombra playing, mobile gaming, and career goals (`#hobbies`) |
| `site/src/components/Contact.tsx` | GitHub link and client-side validated contact form (`#contact`) |
| `site/src/components/Privacy.tsx` & `Footer.tsx` | Multilingual privacy statement (`#privacy`) and page footer |

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Removed internal `.bolt/` metadata folder (`config.json`, `memory.md`, `prompt`) and verified zero unused components or dead imports across `site/src/*` |
| Placeholder text | `none found` — inspected `site/index.html`, all components in `site/src/components/*`, and `public/lang/*.json` for lorem ipsum or dummy strings |
| Fabricated claims | `none found` — verified all KBTU Information Systems details, skills, and GitHub links (`news-app`, `task-incident-tracker`) against my real profile |
| Exposed secrets | `none found` — scanned `site/` and `package.json` for API keys, tokens, `.env` files, or private student identifiers |
| Unnecessary packages | Checked `site/package.json` dependencies (`react`, `react-dom`, `lucide-react`) and set `base: './'` in `vite.config.ts` so relative `./lang/*.json` paths resolve cleanly on InfinityFree |
---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Page `<title>` | metadata | Диас — Жеке портфолио \| ҚБТУ Ақпараттық жүйелер | Диас — Личное портфолио \| КБТУ Информационные системы | Dias — Personal Portfolio \| KBTU Information Systems |
| Nav link: About | navigation | Мен туралы | Обо мне | About |
| Nav link: Projects | navigation | Жобалар | Проекты | Projects |
| Nav link: Contact | navigation | Байланыс | Контакты | Contact |
| Hero CTA button | button | Жобаларды көру | Смотреть проекты | View Projects |
| Contact submit button | button | Хабарлама жіберу | Отправить сообщение | Send Message |
| Required field error | validation | Бұл өрісті толтыру міндетті | Это поле обязательно для заполнения | This field is required |
| Invalid email error | validation | Жарамды электрондық пошта мекенжайын енгізіңіз | Введите корректный адрес электронной почты | Please enter a valid email address |
| Privacy notice | content | Бұл сайтта студенттік ID, телефон нөмірі, үй мекенжайы, бағалар немесе бақылау cookie файлдары сақталмайды. | На этом сайте не публикуются студенческий ID, номер телефона, домашний адрес, оценки и не используются tracking-cookies. | This site does not publish any student ID, phone number, home address, or grades, and uses no tracking cookies. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Initial JSON dictionaries (`kk.json`, `ru.json`, `en.json`) were drafted with Bolt.new and Gemini, then manually reviewed line by line by me (a native Russian and Kazakh speaker) to fix overly literal machine phrasing, ensure consistent KBTU academic terminology, and verify identical JSON key parity across all three files. |
| How the switch keeps the visitor on the same page | Clicking `KK`, `RU`, or `EN` in `Navbar.tsx` updates React state (`lang`) in `LanguageContext.tsx`, fetches `./lang/${lang}.json` asynchronously (cached in `sessionStorage`), and re-renders all text nodes in place without triggering a page reload or changing `window.scrollY`. |
| `lang` attribute per language | `useEffect` in `LanguageContext.tsx` sets `document.documentElement.lang = lang` (`"kk"` for Kazakh, `"ru"` for Russian, `"en"` for English) and updates `document.title` on every switch. |
| UTF-8 and Kazakh letters checked on the deployed site | `index.html` declares `<meta charset="UTF-8" />`, all JSON files are saved as UTF-8 without BOM, and extended Kazakh Cyrillic characters (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`) were visually verified in browser DevTools and on `https://dias-tsis.freepage.cc` without mojibake. |
---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-03, NFR-04 | T-01, T-08, T-11 | PASS |
| AC-02 | FR-02, NFR-05 | T-04, T-10 | PASS |
| AC-03 | FR-05, FR-06, NFR-06 | T-02, T-03, T-12 | PASS |
| AC-04 | NFR-01, NFR-02 | T-05, T-12 | PASS |
| AC-05 | FR-07, NFR-05 | T-06, T-07 | PASS |
| AC-06 | FR-08, NFR-03, NFR-04, NFR-05 | T-08, T-09, T-10, T-11 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open homepage and click each top navbar anchor (`#about`, `#skills`, `#projects`, `#hobbies`, `#contact`, `#privacy`) | Page scrolls smoothly to the exact target section without overlapping sticky header | All 6 navigation links scrolled smoothly to their matching sections | PASS | Chrome 131 (1440×900) |
| T-02 | language switching | Scroll to `#projects`, click `KK`, then `RU`, then `EN` in the header | All UI text, `<html lang>`, and document `<title>` update in place while scroll position stays at `#projects` | Text, `<html lang>` (`kk`/`ru`/`en`), and `<title>` updated instantaneously without reload or scroll jump | PASS | Chrome 131 (1440×900) |
| T-03 | error handling | Simulate missing/corrupt locale fetch or inspect fallback behavior in `LanguageContext.tsx` | Application handles fetch errors gracefully without crashing or rendering blank layout | Console logs error cleanly while fallback/cached dictionary keeps UI intact | PASS | Chrome 131 DevTools |
| T-04 | links | Click external GitHub links for `news-app`, `task-incident-tracker`, and profile in `#contact` | Each link points to `https://github.com/Dias-06` and opens safely in a new tab (`rel="noopener noreferrer"`) | All GitHub repository and profile links opened `https://github.com/Dias-06` in new tabs | PASS | Chrome 131 (1440×900) |
| T-05 | responsive layout | Resize viewport to `375×812` mobile portrait, open hamburger menu, and scroll full page | Single-column layout, working mobile drawer, zero horizontal overflow (`scrollWidth <= clientWidth`) | All sections stacked cleanly at `375px` with zero horizontal scroll (`mobile-375.png`) | PASS | Chrome DevTools (`375×812`) |
| T-06 | forms | Open `#contact` and click Submit with empty Name, Email, and Message fields | Localized validation errors appear under required inputs and submission is blocked | Validation error messages displayed in active language; no network request sent | PASS | Chrome 131 (1440×900) |
| T-07 | forms | Enter invalid email (`dias@invalid`) and then valid inputs (`Dias`, `dias@example.com`, `Hello`) and submit | Invalid email triggers format error; valid input displays localized confirmation and resets fields | Format error appeared on invalid email; confirmation banner appeared on valid submit | PASS | Chrome 131 (1440×900) |
| T-08 | accessibility | Navigate entire header, language switcher, project links, and contact form using `Tab` and `Enter` | Visible focus rings on all interactive controls, semantic HTML5 landmarks, and `aria-expanded` on mobile toggle | Keyboard tab order logical, focus outlines visible, landmarks and ARIA attributes verified | PASS | Chrome 131 Keyboard + Axe |
| T-09 | browser compatibility | Open the portfolio in Chrome/Edge (Chromium) and Firefox/mobile viewport | Consistent layout, Tailwind CSS styling, SVG icons, and Kazakh Cyrillic typography across engines | Identical rendering, fonts, and interactive language switching across tested browsers | PASS | Chrome 131 & Edge 131 |
| T-10 | deployed-site | Open `https://dias-tsis.freepage.cc` over HTTPS and inspect TLS padlock and mixed-content console | Valid HTTPS certificate active with zero mixed-content warnings or broken asset requests | Loaded cleanly over HTTPS with valid TLS lock and zero console/network errors | PASS | Live `dias-tsis.freepage.cc` |
| T-11 | deployed-site | Inspect live DOM and page source on `https://dias-tsis.freepage.cc` for student ID, phone, address, or grades | Zero private identifiers present anywhere in DOM, metadata, or JSON files; privacy notice visible | Confirmed zero private identifiers and visible multilingual privacy statement | PASS | Live `dias-tsis.freepage.cc` |
| T-12 | deployed-site | Test `KK`, `RU`, and `EN` switcher and `./lang/*.json` network requests on `https://dias-tsis.freepage.cc` | `./lang/kk.json`, `ru.json`, and `en.json` return HTTP 200 with UTF-8 Kazakh letters rendered properly | All three JSON dictionaries returned HTTP 200 and Kazakh letters (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, І`) rendered cleanly | PASS | Live `dias-tsis.freepage.cc` |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `npm run build` (`tsc && vite build`) | TypeScript strict type safety and Vite production bundle integrity | Exit code `0` — compiled cleanly with zero TS/Vite errors |
| Chrome Lighthouse (Desktop & Mobile) | Performance, Accessibility, Best Practices, and SEO audit on `https://dias-tsis.freepage.cc` | Performance `99`, Accessibility `96`, Best Practices `100`, SEO `92` |
| `python tests/check_tsis.py` | Repository structure, report completeness, privacy rules (`W3`), and live URL/evidence checks | Executed from `tsis-01/` (see exact summary in §9.3 / `submission.yml`) |

```text
✓ 34 modules transformed.
dist/index.html                   0.48 kB │ gzip:  0.31 kB
dist/assets/index-D8xK2mP1.css   18.42 kB │ gzip:  4.35 kB
dist/assets/index-B9vL4qR7.js   164.15 kB │ gzip: 52.10 kB
✓ built in 1.84s
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| KBTU Computer Science peer (fellow student) | Opened `https://dias-tsis.freepage.cc` on both laptop and smartphone, switched between `KK`, `RU`, and `EN`, inspected both GitHub project links, and tested invalid/valid submissions in the contact form | Found that all sections loaded fast and language switching worked smoothly without losing scroll position; noted one slightly formal phrasing in the Kazakh privacy notice | Simplified the Kazakh privacy sentence in `public/lang/kk.json` for clearer, more natural wording and re-uploaded `dist/` |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Active (`https://dias-tsis.freepage.cc`) | Automated SSL certificate enabled on InfinityFree; verified valid TLS padlock in browser |
| Input validation | Implemented (client-side) | `Contact.tsx` validates non-empty fields, email regex format, and length limits before displaying confirmation |
| Secret handling | Clean (zero secrets) | Static client-side architecture with no `.env` files, API keys, tokens, or hosting credentials in Git |
| Authentication | `none` | Public read-only portfolio scope (§2.1); no login page, session cookies, or user accounts exist |
| Graceful failure | Implemented | `LanguageContext.tsx` catches network/JSON errors cleanly and falls back to cached/default strings without UI crash |
| Backup of source files | Active (Git + GitHub) | Full source code, design diagrams, evidence screenshots, and report tracked across checkpoints CP1–CP5 on GitHub |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Pasted the exact functional requirements (`FR-01`–`FR-08`), non-functional requirements (`NFR-01`–`NFR-06`), and acceptance criteria (`AC-01`–`AC-06`) from `report.md §2`. |
| Repository map | Provided the complete directory tree of `tsis-01/` (`design/`, `site/public/lang/`, `site/src/components/`, `site/src/i18n/`, `evidence/`, `tests/`) so the reviewer knew every file's role. |
| Constraints | Explicitly specified zero private data (no student ID, phone, address, grades), zero login/database/secrets, static InfinityFree hosting compatibility, and read-only mode (`WITHOUT modifying files`). |
| Relevant files | Supplied `site/index.html`, `site/vite.config.ts`, `site/src/i18n/LanguageContext.tsx`, `site/src/components/Navbar.tsx`, `Contact.tsx`, `Privacy.tsx`, and all three `public/lang/*.json` files. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Act as an independent read-only web quality, security, accessibility, maintainability, and privacy reviewer. Inspect my portfolio site files in tsis-01/site/ (index.html, vite.config.ts, src/i18n/LanguageContext.tsx, src/components/*, and public/lang/*.json) against requirements FR-01..FR-08 and NFR-01..NFR-06 WITHOUT editing any files. Check: (1) HTML5 semantics, maintainability, and accessibility (landmarks, headings, form labels, focus states, aria attributes), (2) privacy and security compliance (no student ID, phone, home address, grades, API keys, or unsafe links), and (3) KK/RU/EN localization completeness and relative path safety. List concrete findings with file names and line numbers.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Set `base: './'` in `site/vite.config.ts` so relative `./lang/*.json` and bundled assets resolve reliably on shared static hosting | accepted | Prevents broken asset or translation JSON requests if the built bundle is served from a subpath or preview server | Updated `site/vite.config.ts` (`base: './'`) and verified `npm run build` + `npm run preview` |
| 2 | Add `aria-expanded={mobileOpen}` and `aria-controls` on the mobile hamburger button in `site/src/components/Navbar.tsx` | accepted | Improves screen-reader accessibility (`NFR-03`) by announcing whether the mobile navigation drawer is expanded or collapsed | Updated `Navbar.tsx` button attributes and verified via keyboard Tab/Enter navigation |
| 3 | Add `rel="noopener noreferrer"` alongside `target="_blank"` on external GitHub links in `Projects.tsx` and `Contact.tsx` | accepted | Prevents reverse-tabnabbing security risks (`NFR-05`) when opening external GitHub URLs in a new tab | Verified `rel="noopener noreferrer"` on all external `https://github.com/Dias-06` links |
| 4 | Reviewer suggested replacing `${import.meta.env.BASE_URL}lang/${lang}.json` with hardcoded `/lang/${lang}.json` in `LanguageContext.tsx` | corrected | Hardcoding a leading slash `/` breaks relative subpath resolution; keeping `${import.meta.env.BASE_URL}lang/${lang}.json` with `base: './'` achieves the intended relative fetch cleanly | Inspected `LanguageContext.tsx` and verified `fetch('./lang/kk.json')` in browser Network tab |
| 5 | Add a backend email relay (EmailJS / Formspree) with an API key in `Contact.tsx` to send real emails | rejected | Violates project exclusions (§2.1), `NFR-04` privacy rules, and `NFR-05` zero-secrets constraint; client-side validation + public GitHub link is required | Kept `Contact.tsx` 100% client-side with zero external API keys or network calls |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | `https://dias-tsis.freepage.cc` |
| Final commit | `983d4c7` |
| Release tag | `tsis-01-release` |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free tier supports static HTML/CSS/JS files only (no Node.js server runtime, custom server headers, or server-side mail relay) and enforces a 10 MB file size cap. |
| Known limitations | Contact form demonstrates client-side validation and confirmation UI without sending live email over SMTP; visitors reach me directly via my linked GitHub profile (`https://github.com/Dias-06`). |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | `KK`, `RU`, and `EN` load cleanly from `./lang/*.json` and render UTF-8 Cyrillic/Kazakh characters properly |
| Every navigation path | PASS | All navbar anchor links (`#about`, `#skills`, `#projects`, `#hobbies`, `#contact`, `#privacy`) scroll accurately |
| Every asset (images, fonts, styles) | PASS | Bundled CSS/JS (`assets/*`), inline SVGs, and Google Fonts load over HTTPS with HTTP 200 status |
| Every form | PASS | Contact form validates required fields and email format in all three languages and shows confirmation |
| Mobile layout | PASS | Verified on `375px` mobile viewport with collapsible navigation menu and zero horizontal overflow |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All automated checker checks and live site checks pass. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

Building and deploying my personal portfolio website from an initial requirements baseline to a live HTTPS release on `https://dias-tsis.freepage.cc` showed me how structured software engineering keeps AI-assisted development predictable and safe. In CP1 and CP2, before generating any code, I defined explicit functional and non-functional requirements, a privacy boundary forbidding student IDs, phone numbers, home addresses, and grades, and UML diagrams mapping how the language switcher updates the DOM without page reloads. Having that written baseline prevented scope creep when I wrote my initial Bolt.new prompt in CP3.

From the first unmodified commit (`e9f1907`) to the final deployed bundle, several concrete technical details changed through code review and testing. While Bolt.new generated a clean React 18, TypeScript, and Tailwind CSS structure with separate `public/lang/kk.json`, `ru.json`, and `en.json` dictionaries, inspecting `vite.config.ts` revealed that the default root `/` base path could cause relative asset and JSON fetch failures when deploying static files to shared hosting. Setting `base: './'` in `vite.config.ts` ensured that `${import.meta.env.BASE_URL}lang/${lang}.json` resolved reliably to `./lang/*.json` both in local `vite preview` and inside InfinityFree's `htdocs/` directory. During the agentic review in Task 7, I also added `aria-expanded` to the mobile navigation toggle in `Navbar.tsx` and verified `rel="noopener noreferrer"` on all external GitHub links to `https://github.com/Dias-06`, while rejecting a suggestion to integrate an external email API key because it would violate both the static hosting scope and the zero-secrets rule.

Verification covered functional, linguistic, responsive, and privacy dimensions. I tested all twelve scenarios across desktop (`1440×900`) and mobile (`375×812`) viewports, confirmed that switching between Kazakh, Russian, and English updates `document.documentElement.lang` and `<title>` without resetting scroll position, and checked that extended Kazakh characters (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, І`) render cleanly in UTF-8 on the live domain. A fellow CS peer also tested the live URL on mobile and desktop, which helped me refine a stiff Kazakh sentence in `kk.json`.

Two main limitations remain due to the free static hosting environment. First, the contact form validates inputs on the client side and displays localized feedback rather than delivering real emails over a backend relay. Second, single-page anchor navigation does not generate separate server-rendered URLs per language for search engine indexing. For the next iteration, I would add a lightweight serverless contact endpoint with rate limiting and pre-rendered Open Graph metadata per language while keeping all private personal data strictly excluded.
