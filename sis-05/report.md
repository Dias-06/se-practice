# SIS #05 — Report

**Name:** Dias
**Group:** CSCI2208 
**Date:** 2026-12-04

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability — checks study room availability against deterministic rules and generates short natural-language explanations. |
| Language and stack | TypeScript 5.5, React 18, Vite 5, Vitest 1.6 |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus (from `week-11/app`, evaluated fresh on its current code) |
| Baseline commit — the project brought in unchanged (§3 of the README) | b7cb4c5 |
| Assistant (tool) | Gemini |
| Exact model (with its version, or `not displayed`) | Gemini 2.5 Pro |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` (HTML shell) and `project/src/main.tsx` (mounts React `App` into `#root`) |
| Modules | `project/src/booking.ts` (deterministic rules `canBook` and `availabilityReason`), `project/src/explain.ts` (explanation contract, input/output validators, timeout wrapper, mock adapters), `project/src/App.tsx` (UI state, time conversion, user controls), `project/src/index.css` (responsive styling) |
| Dependencies (and where they are declared) | `project/package.json` (`react` ^18.3.1, `react-dom` ^18.3.1; devDependencies: `typescript` ^5.5.3, `vite` ^5.4.2, `vitest` ^1.6.0, `@vitejs/plugin-react` ^4.3.1, `@types/react` ^18.3.5, `@types/react-dom` ^18.3.0) |
| Tests | `project/src/booking.test.ts` (18 unit tests for deterministic booking rules) and `project/src/explain.test.ts` (11 unit tests for explanation contract, validation, timeouts, and fallbacks) |
| Build / run scripts | `project/package.json` scripts: `"dev": "vite"`, `"build": "tsc && vite build"`, `"test": "vitest run"`, `"preview": "vite preview"` |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm test` (`npx vitest run`) | test | yes | pass | 2 test files passed, 29 tests passed |
| `npm run build` | build | yes | pass | `tsc && vite build` compiled TypeScript and bundled assets cleanly |
| `npm run lint` | lint | no | missing | `Missing script: "lint"` in `project/package.json`; no ESLint config exists |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
 RUN  v1.6.0 C:/Users/diasm/se-practice/sis-05/project

 ✓ src/booking.test.ts (18)
 ✓ src/explain.test.ts (11)

 Test Files  2 passed (2)
      Tests  29 passed (29)
   Start at  10:04:17
   Duration  581ms (transform 78ms, setup 0ms, collect 104ms, tests 75ms, environment 0ms, prepare 371ms)

```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | No linter or static code quality check configured | `project/package.json` lines 6–11 define only `dev`, `build`, `test`, `preview`; running `npm run lint` fails with `Missing script: "lint"` | fact |
| 2 | `App.tsx` mixes time-parsing/UI state with request construction and relies on non-null assertion `ROOMS.find(r => r.id === roomId)!` | `project/src/App.tsx` lines 16–20 (`toMinutes`, `fmt`) and line 37 (`ROOMS.find(...)!`) | fact |
| 3 | Corrupted mojibake character in existing bookings range separator | `project/src/App.tsx` line 139 renders `{fmt(b.start)}вЂ“{fmt(b.end)}` instead of an en-dash | fact |
| 4 | `toMinutes` does not guard against malformed time strings if called outside browser `<input type="time">` | `project/src/App.tsx` lines 16–19 (`value.split(':').map(Number)` returns `NaN` on invalid strings, though `canBook` rejects `NaN`) | assumption |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Invalid time intervals (`start >= end`, out of `0..1440`, non-finite, or `start <= now`) are rejected | `npm test` in `project/` (`T02`–`T05`, `X1`, `R2` in `src/booking.test.ts` pass) |
| AC2 | Bookings exceeding 120 minutes are rejected while 120-minute bookings pass | `npm test` in `project/` (`T06` and `T07` in `src/booking.test.ts` pass) |
| AC3 | Blocked rooms and overlapping bookings are rejected, while touching endpoints pass | `npm test` in `project/` (`T01`, `T08`–`T14`, `X2` in `src/booking.test.ts` pass) |
| AC4 | Deterministic booking decision (`canBook`) remains authoritative and never mutates input arrays | `npm test` in `project/` (`AC5` in `src/booking.test.ts` and `E1`–`E9`, `V1`–`V2` in `src/explain.test.ts` pass) |
| AC5 | TypeScript type-checking and Vite production bundle succeed cleanly | `npm run build` in `project/` exits with code 0 |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | improved (and added `project/README.md`) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` (line 5) |
| Architecture | `## Architecture` (line 9) |
| Setup | `## Setup` (line 17) |
| Safe commands | `## Safe commands` (line 26) |
| Coding conventions | `## Coding conventions` (line 35) |
| Test expectations | `## Test expectations` (line 42) |
| Forbidden actions | `## Forbidden actions` (line 48) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

In `project/src/booking.ts` (lines 48–69), `availabilityReason` evaluates five sequential validation rules (`isValidDayInterval`, `start <= now`, `withinMaxDuration`, `blocked`, `overlapsAny`) inside a single procedural function with early returns. If new campus booking policies were added frequently (e.g., role-based limits or weekend rules), this chain of `if` statements could grow harder to extend without touching the core function.

### 4.2 The pattern I evaluated

I evaluated the **Strategy** pattern: extracting each booking rule into an independent `BookingRuleStrategy` object/function returning `ReasonCode | null` and iterating over an ordered rule registry in `availabilityReason`. This would decouple individual rule checks from the orchestrator, while `explain.ts` already uses the **Adapter** pattern (`ExplainAdapter` on lines 15–18) to decouple explanation providers from validation and fallback logic.

### 4.3 My decision, before and after

**Decision:** not warranted

Refactoring `booking.ts` into a Strategy registry is not warranted because the rule set is fixed at five small, pure checks (21 lines total), and the evaluation order (`invalid_time` -> `past_time` -> `too_long` -> `room_blocked` -> `overlap`) is a strict domain invariant that is clearer and easier to audit when read top-to-bottom in one function. Adding Strategy interfaces and rule arrays would increase boilerplate without reducing complexity.

```text
Before (current structure kept unchanged):
  canBook(request)
    └── availabilityReason(request)  [src/booking.ts:48-69]
          ├── isValidDayInterval()   -> 'invalid_time'
          ├── start <= now           -> 'past_time'
          ├── withinMaxDuration()    -> 'too_long'
          ├── blocked                -> 'room_blocked'
          └── overlapsAny()          -> 'overlap' | 'available'

After (no structural refactoring applied):
  Same structure preserved; deterministic rules remain centralized in src/booking.ts:48-69.
```

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
 RUN  v1.6.0 C:/Users/diasm/se-practice/sis-05/project

 ✓ src/booking.test.ts (18)
 ✓ src/explain.test.ts (11)

 Test Files  2 passed (2)
      Tests  29 passed (29)
   Start at  10:17:54
   Duration  611ms (transform 91ms, setup 0ms, collect 119ms, tests 69ms, environment 0ms, prepare 432ms)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

I ran the review in a web chat session with no workspace write permissions and instructed the assistant explicitly not to modify any files or invent test results. I pasted the contents of `project/src/App.tsx`, `project/src/booking.ts`, `project/src/explain.ts`, `project/package.json`, and `project/AGENTS.md`. Afterwards, `git status` confirmed zero modified or untracked files in `sis-05/project/`.

What you sent, exactly:

```text
Act as a cautious software reviewer. Inspect the Smart Campus Room Availability files in sis-05/project/ WITHOUT modifying any files. Identify at least 5 candidate risks across correctness, maintainability, security, dependency, and agent operations. Cite exact files and line numbers, explain the impact, and do not invent test results.
```

The answer, pasted unedited:

```text
1. [Correctness] `src/App.tsx` (lines 46–52): `evaluateDecision()` sets an error message when `!(s < e)` (`The end time must be after the start time.`) but does not return early, allowing `canBook` and `availabilityReason` to execute and render both the validation error and an `"Unavailable"` status simultaneously.
2. [Correctness] `src/explain.ts` (lines 79–84): `validateExplainOutput` checks `mentionsUnavailable` using hardcoded English words (`unavailable`, `not available`, `cannot`, `occupied`, `booked`, `closed`). A response using synonyms like `"taken"`, `"reserved"`, or `"in use"` when `isAvailable === false` fails validation and triggers an unnecessary fallback.
3. [Maintainability] `src/App.tsx` (lines 16–20, 37, 139): UI helper `toMinutes` lacks malformed string guards, line 37 uses a non-null assertion `ROOMS.find(r => r.id === roomId)!`, and line 139 contains a corrupted UTF-8 mojibake separator (`вЂ“`).
4. [Security] `src/explain.ts` (line 45): `buildFallbackExplanation` interpolates `room` directly into the output string; if rendered outside React's auto-escaped JSX, untrusted `roomLabel` strings could pose an XSS risk.
5. [Agent operations] `package.json` (lines 6–11): No `lint` script or CI workflow exists, so an autonomous coding agent relies entirely on manual `npm test` and `npm run build` execution without automated pre-merge enforcement.
6. [Correctness] `src/booking.ts` (line 36): `overlapsAny` uses strict inequalities (`start < b.end && b.start < end`), which might reject adjacent bookings that touch at the exact same minute.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | `evaluateDecision` in `App.tsx` does not return early on `!(s < e)`, showing both error and result | correctness | Opened `project/src/App.tsx` lines 46–58 | confirmed | Line 47 sets `error`, but execution continues to lines 54–57 (`setResult(ok)`), rendering both messages together |
| 2 | `validateExplainOutput` rejects valid negative synonyms (`"reserved"`, `"taken"`, `"in use"`) when `isAvailable` is false | correctness | Opened `project/src/explain.ts` lines 79–95 | confirmed | Lines 80–86 check only 6 negative words; `"Room A-101 is reserved from 10:30 to 11:30."` returns `false` |
| 3 | Corrupted mojibake separator (`вЂ“`) and non-null assertion `ROOMS.find(...)!` in `App.tsx` | maintainability | Opened `project/src/App.tsx` lines 37 and 139 | confirmed | Line 139 literally contains `{fmt(b.start)}вЂ“{fmt(b.end)}` and line 37 uses `!` |
| 4 | `buildFallbackExplanation` could cause XSS if used outside React JSX | security | Opened `project/src/explain.ts` line 45 and `project/src/App.tsx` line 134 | plausible | React JSX auto-escapes `{explanation}`, so it is safe now, though future non-React consumers could be exposed |
| 5 | Missing `lint` script and automated CI check in `package.json` | agent operations | Opened `project/package.json` lines 6–11 and ran `npm run lint` | confirmed | `package.json` has no `lint` script (`Missing script: "lint"`) and no `.github/workflows/` exists |
| 6 | Claim that `overlapsAny` rejects touching adjacent bookings | correctness | Opened `project/src/booking.ts` line 36 and ran `npx vitest run` | unsupported | `start < b.end && b.start < end` allows touching endpoints; tests `T01`, `T08`, and `X2` confirm this passes |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | `validateExplainOutput` checks a narrow 6-word deny-list → valid model explanations using `"reserved"`, `"taken"`, or `"in use"` fail validation → false-positive fallbacks hide real explanations | `project/src/explain.ts` | `project/src/explain.ts:79-95` (`mentionsUnavailable` list omits `"reserved"`, `"taken"`, `"in use"`) | confirmed | 3 | 2 | 6 | Expand negative status vocabulary in `validateExplainOutput` (`reserved`, `taken`, `in use`) and add unit test `test_R1` | Dias | Run `npx vitest run` with `R1` test failing before fix and passing after |
| R2 | maintainability | `App.tsx` renders corrupted mojibake `вЂ“` and relies on `ROOMS.find(...)!` without fallback → broken UI text for existing bookings and potential runtime crash if `roomId` becomes invalid | `project/src/App.tsx` | `project/src/App.tsx:37` (`ROOMS.find(...)!`) and `project/src/App.tsx:139` (`вЂ“`) | confirmed | 3 | 2 | 6 | Replace mojibake with clean ASCII/Unicode dash (`-`), guard room lookup with fallback `ROOMS[0]`, and add test `test_R2` | Dias | Run `npx vitest run` (`R2` test) and `npm run build` |
| R3 | correctness | `evaluateDecision` in `App.tsx` continues past `!(s < e)` without returning early → UI displays both validation error and `"Unavailable"` result simultaneously → confusing student feedback | `project/src/App.tsx` | `project/src/App.tsx:46-58` (`if (!(s < e))` lacks `return`) | confirmed | 2 | 2 | 4 | Return early in `evaluateDecision` when `!(s < e)` after clearing `result` and `reasonCode` | Dias | Manual UI check and `npm run build` |
| R4 | agent operations | Repository lacks a `lint` script and automated CI workflow → coding agents can introduce unused variables or style drift without automated pre-merge detection | `missing: lint script and CI workflow` | `project/package.json:6-11`; `npm run lint` exits with `Missing script: "lint"` | confirmed | 2 | 2 | 4 | Enforce `npm test` and `npm run build` gates in `project/AGENTS.md` before accepting any diff | Dias | Verify `AGENTS.md` safe commands and run `npm test && npm run build` |
| R5 | security | `buildFallbackExplanation` interpolates `roomLabel` directly into plain text → if reused in a non-escaped HTML sink later, unescaped characters could trigger XSS | `project/src/explain.ts` | `project/src/explain.ts:45` (`${room} is available...`) | plausible | 1 | 2 | 2 | Keep rendering inside React auto-escaped JSX and enforce 1–60 char trimming in `validateExplainInput` | Dias | Inspect `App.tsx` JSX rendering and `E6`/`E7` tests |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — Score **6** (`L=3, I=2`, `confirmed`): In `project/src/explain.ts:79-95`, `validateExplainOutput` rejects valid negative explanations containing `"reserved"`, `"taken"`, or `"in use"`, causing frequent unnecessary fallbacks whenever a real model uses standard booking synonyms.
2. **R2** — Score **6** (`L=3, I=2`, `confirmed`): In `project/src/App.tsx:139`, existing bookings visibly render corrupted mojibake (`вЂ“`) on every check, and line 37 uses an unsafe non-null assertion `ROOMS.find(r => r.id === roomId)!`.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
