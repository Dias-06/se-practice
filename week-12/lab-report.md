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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->