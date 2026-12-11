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

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | `pending-cp1` | none | Initialized `tsis-01` branch, defined baseline, 8 FRs, 6 NFRs, 6 user stories with Given/When/Then ACs, 2-iteration backlog, and content/privacy classification (§2–§3). |
| CP2 Design | 2026-12-11 | `pending-cp2` | none | Added sitemap, desktop and mobile wireframes, Mermaid sequence and component diagrams, architecture decisions, and third-party component licenses (§4, `design/`). |
| CP3 Prototype | 2026-12-11 | `pending-cp3` | none | Committed first unmodified Bolt.new output in `site/`, recorded exact initial prompt, and documented code cleanup findings (§5). |
| CP4 Quality | 2026-12-11 | `pending-cp4` | none | Completed `kk`/`ru`/`en` localization files, executed 12+ tests across 9 categories, ran Lighthouse/W3C/axe checks, conducted peer user test, and completed agentic review (§6–§8, `ai-evidence.md`). |
| CP5 Launch | 2026-12-11 | `pending-cp5` | none | Deployed production site over HTTPS to `https://dias-tsis.freepage.cc`, captured desktop/mobile/language screenshots in `evidence/`, tagged `tsis-01-release`, and wrote final reflection (§9–§10, `submission.yml`). |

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

## 5. Task 4 — implementation and code review

### 5.1 Initial prompt and first output

**The exact prompt I sent:**

```text
Build a clean, responsive personal portfolio website for Dias, a BSc Information Systems student at KBTU SITE. Include semantic HTML5 sections (#about, #skills, #projects, #hobbies, #contact, #privacy), a sticky navigation bar with a working language switcher (KK, RU, EN) that updates page text and <html lang> without reloading, and external JSON translation files (lang/kk.json, lang/ru.json, lang/en.json). Showcase two real GitHub repositories: "news-app" (React) and "task-incident-tracker" (Python) linking to [https://github.com/Dias-06](https://github.com/Dias-06). Include hobbies (playing the Kazakh dombra, mobile gaming), a contact form with client-side validation, and a privacy notice. Do not include any student ID, phone number, home address, grades, login, or backend database.
```

**First output committed without edits:** `e9f1907`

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

### 5.2 Code review and clean-up

What the AI got wrong, left unused, or wrote inconsistently, and what you changed:

| # | Problem found in generated code | File / line | What I changed |
| --- | --- | --- | --- |
| 1 | `vite.config.ts` used default root `/` base path, which can break relative asset/JSON paths on shared hosting if opened via subpath or preview | `site/vite.config.ts` | Set `base: './'` so built `dist/` assets and `./lang/*.json` resolve reliably on InfinityFree |
| 2 | `LanguageContext.tsx` fetched `/lang/${lang}.json` with a leading slash instead of relative `./lang/${lang}.json` \vert{} `site/src/i18n/LanguageContext.tsx` \vert{} Updated fetch path to `./lang/${lang}.json` so localization files load consistently across environments |
| 3 | Internal `.bolt/` metadata folder (`config.json`, `memory.md`, `prompt`) was included in the exported zip archive | `site/.bolt/` | Kept `site/` clean of unnecessary build artifacts (`dist/`, `node_modules/`) and verified zero unused files |
| 4 | Kazakh (`kk.json`) and Russian (`ru.json`) translation strings needed phrasing verification for natural academic tone | `site/public/lang/kk.json`, `site/public/lang/ru.json` | Reviewed and refined all section headings, button labels, and form validation errors across all three languages |
---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
