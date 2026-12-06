# Week 12 — Lab report

**Name:** Dias
**Group:** CS
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 726e07b |
| Code-based stack (language, framework, test runner) | TypeScript, React 18 + Vite, Vitest 1.6.0 |
| Low-code builder | Google Sheets |
| Assistant (tool) | Gemini |
| Its exact model (with its version, or `not displayed`) | Gemini 2.5 Pro |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 726e07b |
| The availability function (file and name) | `week-12/app/src/booking.ts` — `canBook` and `availabilityReason` |
| The booking data the page holds now | Room A-101 with one existing booking `B1 10:00-11:00` (minutes 600–660) and default `now = 09:00` (540) |
| The behaviour I expect, in one sentence | The baseline app accepts start and end times in minutes, checks availability for Room A-101 against B1, and generates a validated mock explanation without altering bookings. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
 RUN  v1.6.0 C:/Users/diasm/se-practice/week-12/app

 ✓ src/booking.test.ts (18)
 ✓ src/explain.test.ts (11)

 Test Files  2 passed (2)
      Tests  29 passed (29)
   Start at  21:48:04
   Duration  672ms (transform 90ms, setup 0ms, collect 173ms, tests 65ms, environment 0ms, prepare 325ms)
```

### 2.3 The baseline screenshot

`evidence/baseline.png` shows the frozen Week 11 Smart Campus Room Availability page running locally with Room A-101, start/end time inputs, existing booking `B1 10:00–11:00`, the deterministic availability status, and the "Explain availability" panel before any Week 12 changes.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether Room A-101 is available for a chosen future start time and duration so that I receive a clear Available or Unavailable decision with an exact reason code without modifying existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` input (`HH:MM`) compared against `now` (`HH:MM`); if `start <= now`, `isAvailable = false`, `reasonCode = "past_time"`, message `"Choose a start time later than now."` | Cell `B2` (`start`) compared against `B5` (`now`); if `B2 <= B5`, formula returns `isAvailable = FALSE`, `reasonCode = "past_time"`, message `"Choose a start time later than now."` |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` number input; if non-integer, `<= 0`, or `end > 24:00`, returns `reasonCode = "invalid_time"` (`"Enter a duration from 1 to 120 minutes."`); if `> 120`, returns `reasonCode = "too_long"` (`"A booking can last at most 120 minutes."`) | Cell `B3` (`durationMinutes`); `INT(B3)<>B3`, `B3<=0`, or `end > TIME(24,0,0)` outputs `invalid_time`; `B3>120` outputs `too_long` with corresponding clear message cells |
| SC3 | Overlapping bookings are unavailable. | `bookings` array (`B1 10:00-11:00`, `B2 14:00-15:00`) checked via `start < b.end && end > b.start`; if true, returns `isAvailable = false`, `reasonCode = "overlap"`, message naming the conflicting slot | Fixed bookings range `A10:C11` (`B1`, `B2`) checked via `AND(start < b_end, end > b_start)`; if either overlaps, outputs `FALSE`, `reasonCode = "overlap"`, and conflict message |
| SC4 | Blocked room is unavailable. | `roomBlocked` (`yes`/`no` toggle); when `"yes"`, returns `isAvailable = false`, `reasonCode = "room_blocked"`, message `"Room A-101 is blocked."` | Dropdown cell `B4` (`yes`/`no`); when `B4="yes"`, formula outputs `FALSE`, `reasonCode = "room_blocked"`, message `"Room A-101 is blocked."` |
| SC5 | Display a clear decision without changing existing bookings. | UI renders `isAvailable` (`Available` / `Unavailable`), `reasonCode`, and `message` from pure evaluation without mutating `bookings` | Output cells `B7:B9` display `isAvailable`, `reasonCode`, and `message` via read-only formulas that never write to `A10:C11` |
| SC6 | Invalid input receives understandable feedback. | Validation module catches malformed `start`/`now`, non-whole/non-positive `durationMinutes`, or `end > 24:00` and displays a plain-English explanation | Input validation and formula branches catch non-integer/zero/negative durations and malformed times, displaying a plain-English error sentence in `B9` |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | string `HH:MM`, same day (`00:00`–`23:59`) | Time/text input `start` (`HH:MM`) | Cell `B2` formatted as time/text `HH:MM` |
| `durationMinutes` | whole integer minutes (`> 0`, `end <= 24:00`) | Number/text input `durationMinutes` | Cell `B3` numeric input (whole minutes) |
| `roomBlocked` | `"yes"` or `"no"` | Select/checkbox control (`"yes"` / `"no"`) | Cell `B4` data-validation dropdown (`yes`, `no`) |
| `now` | string `HH:MM` (default `"09:00"` for tests) | Time/text input `now` (`HH:MM`, default `"09:00"`) | Cell `B5` time/text input (set to `09:00`) |
| `bookings` | fixed list `[B1 10:00-11:00, B2 14:00-15:00]`, immutable | Constant array `INITIAL_BOOKINGS` in `src/booking.ts` | Static read-only table `A10:C11` (`B1 10:00-11:00`, `B2 14:00-15:00`) |
| `isAvailable` | boolean (`true` / `false`) | Displayed status badge (`true` / `false` — Available / Unavailable) | Cell `B7` formula output (`TRUE` / `FALSE`) |
| `reasonCode` | `"invalid_time"`, `"past_time"`, `"too_long"`, `"room_blocked"`, `"overlap"`, `"available"` | Displayed code badge showing exact `reasonCode` string | Cell `B8` formula output returning exact lowercase `reasonCode` |
| `message` | string (student-facing explanation sentence) | Displayed feedback paragraph from deterministic rule output | Cell `B9` formula output displaying human-readable sentence |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `week-12/app/src/validation.ts` (`validateBookingInput`, `parseClockMinutes`) | Validates `HH:MM` format for `start` and `now`, checks that `durationMinutes` is a positive whole integer, and verifies `end <= 24:00` (1440 minutes). |
| Availability calculation | `week-12/app/src/booking.ts` (`availabilityReason`, `canBook`, `evaluateBooking`) | Evaluates deterministic rules in strict order (`invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`) against immutable `INITIAL_BOOKINGS` (`B1`, `B2`). |
| UI display | `week-12/app/src/App.tsx` (`App`) | Renders inputs (`start`, `durationMinutes`, `roomBlocked`, `now`), displays `isAvailable`, `reasonCode`, and `message`, lists existing bookings `B1` and `B2`, and keeps the optional explanation box separate. |

### 4.2 How to run it

```text
cd week-12/app
npm install
npx vitest run
npm run build
npm run dev
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local TypeScript + React (Vite) project with Vitest. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Created and updated the modules for the Week 12 common contract:
1. week-12/app/src/validation.ts — Added `parseClockMinutes`, `formatClockMinutes`, and `validateBookingInput` to validate `HH:MM` strings, whole positive `durationMinutes`, and same-day end boundary (`<= 1440`).
2. week-12/app/src/booking.ts — Defined immutable `INITIAL_BOOKINGS` (`B1 10:00–11:00`, `B2 14:00–15:00`) and `evaluateBooking` returning `{ isAvailable, reasonCode, message, endLabel }` while keeping `availabilityReason` and `canBook` intact.
3. week-12/app/src/App.tsx — Updated the form controls to `start`, `durationMinutes`, `roomBlocked` (`yes`/`no`), and `now`, displaying `isAvailable`, `reasonCode`, `message`, existing bookings, and preserving the mock `Explain availability` feature.
4. week-12/app/src/index.css — Added responsive layout styling so controls and cards stack cleanly below 480px without horizontal overflow.
5. week-12/app/src/booking.test.ts — Added automated Vitest cases T1–T8 covering every contract rule and booking immutability while keeping all 18 baseline tests green.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `week-12/app/src/validation.ts` | Created standalone validation module for `HH:MM` parsing, integer duration check, and `<= 24:00` boundary. | accept | Cleanly isolates input validation from deterministic rule evaluation and provides clear error messages for SC6. |
| `week-12/app/src/booking.ts` | Added `INITIAL_BOOKINGS` (`B1`, `B2`) and `evaluateBooking` mapping `ReasonCode` to student-facing messages. | accept | Preserves `availabilityReason` and `canBook` semantics while matching all six `reasonCode` values in §3. |
| `week-12/app/src/App.tsx` | Replaced end-time input with `durationMinutes` and `roomBlocked` (`yes`/`no`), rendering decision card and `B1`/`B2`. | accept | Matches every field name in §3.3 and keeps existing bookings read-only. |
| `week-12/app/src/index.css` | Added `box-sizing: border-box` and responsive `@media (max-width: 480px)` rules. | accept | Ensures both desktop (`code-desktop.png`) and 375px narrow view (`code-narrow.png`) render without horizontal scrolling. |
| `week-12/app/src/booking.test.ts` | Appended tests T1–T8 verifying all contract cases and `INITIAL_BOOKINGS` immutability. | accept | All 37 tests (`26` in `booking.test.ts` + `11` in `explain.test.ts`) pass in Vitest. |

### 4.5 Desktop and narrow screens

`evidence/code-desktop.png` shows the full form row (`Start time`, `Duration`, `Room blocked`, `Current time`) side-by-side above the action buttons, the green `Available (isAvailable: true)` decision card with `reasonCode: available`, and the immutable `B1` and `B2` list. `evidence/code-narrow.png` (captured at 375px phone width) shows the inputs and buttons stacked vertically in a single column with `box-sizing: border-box` and full-width controls, eliminating horizontal overflow while keeping all text and badges readable.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets |
| Plan (must be a free one: say so) | Free personal Google account (Google Docs Editors web plan, $0) |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | `week-12/lowcode/room-availability.xlsx` (exported spreadsheet containing input cells, validation dropdown, formulas, and static bookings table) |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Cell `B2` formatted as `HH:MM` time/text input (e.g. `11:30`) |
| Duration control | Cell `B3` numeric input for whole minutes (e.g. `60`) |
| Room-status control | Cell `B4` with Data Validation dropdown restricted to `yes, no` |
| Current-time control | Cell `B5` formatted as `HH:MM` time/text input set to `09:00` |
| Bookings data (where B1 and B2 live) | Read-only static table in `A11:C13`: `A12:C12` (`B1`, `10:00`, `11:00`) and `A13:C13` (`B2`, `14:00`, `15:00`) |
| Availability workflow (the rules, in order) | Single deterministic formula chain in `B8` (`reasonCode`), `B7` (`isAvailable`), and `B9` (`message`) evaluated in strict order: `invalid_time` -> `past_time` -> `too_long` -> `room_blocked` -> `overlap` -> `available`. |
| Expressions or scripts (paste each one) | `B7`: `=B8="available"` ; `B8`: `=IF(OR(ISERROR(TIMEVALUE(TEXT(B2,"hh:mm"))), ISERROR(TIMEVALUE(TEXT(B5,"hh:mm"))), NOT(ISNUMBER(B3)), INT(B3)<>B3, B3<=0, (TIMEVALUE(TEXT(B2,"hh:mm"))*1440 + B3)>1440), "invalid_time", IF(TIMEVALUE(TEXT(B2,"hh:mm"))<=TIMEVALUE(TEXT(B5,"hh:mm")), "past_time", IF(B3>120, "too_long", IF(LOWER(TRIM(B4))="yes", "room_blocked", IF(OR(AND(TIMEVALUE(TEXT(B2,"hh:mm"))<TIMEVALUE(TEXT(C12,"hh:mm")), TIMEVALUE(TEXT(B12,"hh:mm"))<(TIMEVALUE(TEXT(B2,"hh:mm"))+B3/1440)), AND(TIMEVALUE(TEXT(B2,"hh:mm"))<TIMEVALUE(TEXT(C13,"hh:mm")), TIMEVALUE(TEXT(B13,"hh:mm"))<(TIMEVALUE(TEXT(B2,"hh:mm"))+B3/1440))), "overlap", "available")))))` ; `B9`: `=IF(B8="invalid_time", "Enter a valid start time and whole duration within the same day.", IF(B8="past_time", "Choose a start time later than now.", IF(B8="too_long", "A booking can last at most 120 minutes.", IF(B8="room_blocked", "Room A-101 is blocked.", IF(B8="overlap", "Overlaps with an existing booking (B1 or B2).", "Room A-101 is available.")))))` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Automated unit test runner (`Vitest` equivalent) and separate code modules | Executed all 8 test cases (T1–T8) manually in cells `B2:B4` and documented the observed outputs and screenshots in `evidence/lowcode-desktop.png` and `evidence/lowcode-narrow.png`. |

### 5.4 Incomplete, mocked or simulated

No external backend, real-time server clock, or automated test runner is connected in Google Sheets; `now` (`B5`) is entered manually as `09:00` for deterministic testing, and the sheet has no persistence workflow beyond its static `A12:C13` bookings range.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | `isAvailable: true` · `available` | PASS | `TRUE` · `available` | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | `isAvailable: false` · `overlap` | PASS | `FALSE` · `overlap` | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | `isAvailable: false` · `room_blocked` | PASS | `FALSE` · `room_blocked` | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | `isAvailable: false` · `invalid_time` | PASS | `FALSE` · `invalid_time` | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | `isAvailable: false` · `too_long` | PASS | `FALSE` · `too_long` | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | `isAvailable: false` · `past_time` | PASS | `FALSE` · `past_time` | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | `isAvailable: true` · `available` | PASS | `TRUE` · `available` | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | `INITIAL_BOOKINGS` equals `B1 (10:00–11:00)` and `B2 (14:00–15:00)` · `unchanged` | PASS | `A12:C13` still contains only `B1 (10:00–11:00)` and `B2 (14:00–15:00)` · `unchanged` | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 4 | 2 |
| Implementation | 12 | 7 |
| Debugging | 3 | 3 |
| Testing | 4 | 5 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Line-by-line `git diff` across `validation.ts`, `booking.ts`, `App.tsx`, and `booking.test.ts` plus automated Vitest run | Inspecting cell formulas in `B7:B9` and Data Validation rules in `B4` directly in Google Sheets |
| How it is exported | Standard source files in `week-12/app/` and production bundle via `npm run build` (`dist/`) | Downloaded via File -> Download -> Microsoft Excel (`.xlsx`) to `week-12/lowcode/room-availability.xlsx` |
| How it is version-controlled | Plain-text TypeScript/CSS files tracked natively in Git with atomic commits | Google Sheets built-in Version History in cloud plus binary `.xlsx` snapshot committed to Git |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| The code-based Vitest suite executed all 37 tests (including T1–T8) in 514 ms, whereas running T1–T8 manually in Google Sheets took 5 minutes of cell-by-cell input. | measured |
| Maintaining and reading nested `IF(OR(AND(...)))` spreadsheet formulas feels significantly more fragile and error-prone than reading modular TypeScript `switch` and helper functions. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Tested `0`, `-5`, `121`, decimal `30.5`, invalid time text, and HTML/script strings in inputs | ok | ok | `validateBookingInput` rejects non-integer/non-positive/malformed values with `invalid_time` and React escapes text; Sheets `B8` catches `ISERROR(TIMEVALUE(...))` and `INT(B3)<>B3` without formula injection |
| Permissions and public sharing | Checked local dev server binding (`localhost`) and Google Sheet Share settings | ok | ok | Code-based app runs locally with no public deployment; Google Sheet sharing is restricted to owner only (Private) |
| Secrets | Scanned `week-12/app/src/` and spreadsheet cells for API keys, tokens, or credentials | ok | ok | Zero `.env` files, API keys, or external endpoints exist in `app/src/` or `room-availability.xlsx` |
| Connector access | Checked external network calls, database connectors, or Google Apps Script authorizations | n/a | n/a | Neither build uses external connectors, third-party APIs, or Apps Script permissions |
| Dependency and platform updates (SCA) | Inspected `week-12/app/package.json` dependencies and Google Sheets hosted runtime | ok | ok | Code-based uses pinned React 18, Vite, and Vitest 1.6.0 with no unreviewed packages; Google Sheets is managed and patched automatically by Google |
| Safe manual runtime checks (DAST) | Tested boundary inputs (`09:00` start, `13:00` for 60 min, `23:30` for 60 min) and verified booking list integrity | ok | ok | Both builds blocked `<= now` and `> 24:00` overflows and left `B1` and `B2` unmodified |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6 table: T1–T8 all `PASS` in both builds |
| Build and repair time | 15 min (12 + 3) | 10 min (7 + 3) | §7.1 recorded implementation + debugging minutes |
| Customization | High (modular TS functions, custom responsive CSS, mock explanation adapter) | Limited (constrained to single-cell nested Excel/Sheets formulas and basic grid layout) | `validation.ts`, `booking.ts`, `App.tsx` vs single formula in `B8` |
| Security controls | Explicit type/integer/range guards in code + React auto-escaping + local-only execution | Spreadsheet Data Validation dropdown + formula `ISERROR` checks + Google Drive private ACL | §8 security review rows 1–2 |
| Versioning / portability | Plain-text Git diffs, reproducible `npm run build`, portable across any Node host | Binary `.xlsx` export loses live Google Sheets revision diffs and mobile responsiveness | §7.3 and `evidence/lowcode-narrow.png` |
| Ongoing cost | $0 (open-source stack, runs locally or on static hosting) | $0 on personal Google account (scales to paid Google Workspace plans for organization governance) | §1 and §5.1 free-tier setup |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsuppor     ted assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
Both builds passed all 8 acceptance tests (T1–T8), proving that the deterministic availability rules can be expressed accurately in either TypeScript or Google Sheets formulas. However, the engineering trade-offs differ sharply:
- Speed vs. Maintainability: The low-code Google Sheets prototype took 10 minutes of build and repair time compared to 15 minutes for the TypeScript + React build, making it faster for an initial throwaway prototype. However, encoding all six rules into one nested `IF(OR(AND(...)))` formula in cell `B8` makes future rule changes difficult to review and error-prone.
- Verification & Portability: The code-based build runs 37 automated Vitest unit tests in 514 ms, tracks clean line-by-line diffs in Git, and adapts cleanly to a 375px mobile viewport (`code-narrow.png`). The low-code build requires manual re-testing after every formula edit, exports as an opaque binary `.xlsx` file, and exhibits horizontal scrolling on narrow screens (`lowcode-narrow.png`).
- Recommendation: Ship and maintain the code-based TypeScript/React build for production campus use, while reserving Google Sheets only for rapid internal rule prototyping.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds passed all 8 acceptance tests (T1–T8) and the code-based build took 15 minutes vs 10 minutes for low-code. | Cross-checked against §6 (8/8 PASS in both columns) and §7.1 (12+3 = 15 min vs 7+3 = 10 min). | confirmed |
| The code-based build runs 37 automated Vitest unit tests in 514 ms and adapts cleanly to a 375px mobile viewport. | Checked Vitest terminal output (`37 passed` in `514ms`) and inspected `evidence/code-narrow.png` vs `evidence/lowcode-narrow.png`. | confirmed |
| Google Sheets exports as an opaque binary `.xlsx` file that cannot show line-by-line Git diffs. | Ran `git status` and inspected `week-12/lowcode/room-availability.xlsx`; Git treats `.xlsx` as a binary blob rather than readable source text. | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

I recommend shipping the code-based TypeScript and React build rather than the Google Sheets low-code version. Although both builds passed 8/8 identical acceptance tests (T1–T8) in §6 and the low-code prototype was 5 minutes faster to build and debug (10 minutes versus 15 minutes in §7.1), the code-based version provides automated regression testing (37 Vitest tests running in 514 ms), clean line-by-line Git diffs, strict input validation in `validation.ts` (§8), and a responsive mobile layout (`code-narrow.png`) without horizontal scrolling.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |

---

## 10. Reflection

Building the same room-availability contract twice showed me where AI assistance helps and where engineering discipline still matters. In the code-based build, the assistant cleanly separated `validation.ts`, `booking.ts`, and `App.tsx` and generated automated tests for T1–T8, though I had to verify that `evaluateBooking` preserved the exact `reasonCode` priority order (`past_time` before `too_long`, and `room_blocked` before `overlap`) and check narrow-screen rendering at 375px myself. In Google Sheets, writing the nested `IF` formula in cell `B8` initially risked failing on text versus time cell formatting until I wrapped inputs in `TIMEVALUE(TEXT(...,"hh:mm"))` and tested T1–T8 manually, confirming that boundary case T7 (`13:00` for `60` minutes touching `B2` at `14:00`) returned `available`. Finally, I verified every claim in the AI comparison against my own timed minutes in §7.1 and screenshots rather than accepting general statements without evidence.