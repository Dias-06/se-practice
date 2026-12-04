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
| 1a | Tests, one command | yes | `npm test` (`vitest run` in `project/package.json`) runs all tests in one command |
| 1b | Lint or type check | no | No `lint` script or ESLint configuration exists (`npm run lint` returns `Missing script: "lint"`) |
| 1c | Build or run from a clean copy | yes | `npm run build` (`tsc && vite build`) compiles cleanly from a clean copy |
| 1d | Pinned dependencies | yes | `project/package-lock.json` locks exact dependency versions |
| 2a | README accurate | yes | `project/README.md` documents `npm install`, `npm test`, `npm run build`, and `npm run dev` accurately |
| 2b | Reproducible setup | yes | Installing from `project/README.md` (`npm install`) reproduces the test and build environment cleanly |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` defines all seven required topics and all four forbidden actions |
| 3a | CI | no | No `.github/workflows/` CI pipeline exists in the repository |
| 3b | Logging an agent can read | yes | Vitest and TypeScript CLI outputs emit structured, readable pass/fail diagnostics to stdout/stderr |
| 3c | Security safeguards | no | No automated secret scanner (`gitleaks`) or dependency audit script is configured |
| 3d | Review gate before merge | no | No `CODEOWNERS` or branch protection rule file exists inside `project/` |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

- **1b (Level 1 — Lint or type check):** Needs a configured linter script (e.g., `"lint": "eslint src"` in `project/package.json` with an ESLint config) so Level 1 reaches 4/4 (100% ≥ 80%) and unlocks Level 1 and Level 2.
- **3a, 3c, 3d (Level 3 — Agent-ready):** Needs a GitHub Actions CI workflow (`.github/workflows/ci.yml`), automated secret/dependency checks, and a `CODEOWNERS` / branch review policy.     

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I updated `validateExplainOutput` in `project/src/explain.ts` to accept valid negative booking synonyms (`"reserved"`, `"taken"`, and `"in use"`) when `isAvailable` is `false`, and added regression test `R1` in `project/src/explain.test.ts`. I rejected any changes to `canBook` or `availabilityReason` in `booking.ts` so the deterministic booking rules remain completely untouched.

The test that fails before the fix (or why a test is not feasible):

```text
FAIL  src/explain.test.ts > R1: valid negative synonyms like reserved or taken pass output validation
AssertionError: expected true to be false // Object.is equality
- Expected: false
+ Received: true
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/src/explain.ts b/sis-05/project/src/explain.ts
--- a/sis-05/project/src/explain.ts
+++ b/sis-05/project/src/explain.ts
@@ -80,7 +80,10 @@ export function validateExplainOutput(
     lower.includes('cannot') ||
     lower.includes('occupied') ||
     lower.includes('booked') ||
-    lower.includes('closed');
+    lower.includes('closed') ||
+    lower.includes('reserved') ||
+    lower.includes('taken') ||
+    lower.includes('in use');
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I added pure exported helpers `resolveRoom` (providing a safe fallback to `ROOMS[0]` instead of the unsafe non-null assertion `ROOMS.find(...)!`) and `formatBookingRange` (replacing the corrupted UTF-8 mojibake `вЂ“` with a clean `-` separator) in `project/src/App.tsx`, and added test `R2` in `project/src/app.test.ts`. I rejected adding extra UI components or refactoring unrelated state hooks.

The test that fails before the fix (or why a test is not feasible):

```text
FAIL  src/app.test.ts > R2: unknown room id falls back safely and range uses clean separator
TypeError: resolveRoom is not a function
 ❯ src/app.test.ts:5:24
      3| 
      4| test('R2: unknown room id falls back safely and range uses clean separator', () => {
      5|   const fallbackRoom = resolveRoom('non-existent-room');
       |                        ^
      6|   expect(fallbackRoom.id).toBe('a101');
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/src/App.tsx b/sis-05/project/src/App.tsx
--- a/sis-05/project/src/App.tsx
+++ b/sis-05/project/src/App.tsx
@@ -18,6 +18,12 @@ const toMinutes = (value: string) => {
 const fmt = (m: number) =>
   `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
 
+export const resolveRoom = (id: string): Room =>
+  ROOMS.find((r) => r.id === id) ?? ROOMS[0];
+
+export const formatBookingRange = (b: Interval): string =>
+  `${fmt(b.start)}-${fmt(b.end)}`;
+
 export default function App() {
   const [roomId, setRoomId] = useState('a101');
   const [now, setNow] = useState('09:00');
@@ -34,7 +40,7 @@ export default function App() {
   const [error, setError] = useState('');
   const [simulateFailure, setSimulateFailure] = useState(false);
 
-  const room = ROOMS.find(r => r.id === roomId)!;
+  const room = resolveRoom(roomId);
 
   function check() {
     setResult(null);
@@ -136,7 +142,7 @@ export default function App() {
         </div>
       )}
       <h2>Existing bookings</h2>
-      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}вЂ“{fmt(b.end)}</li>) : <li>none</li>}</ul>
+      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{formatBookingRange(b)}</li>) : <li>none</li>}</ul>
     </main>
   );
 }
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
 RUN  v1.6.0 C:/Users/diasm/se-practice/sis-05/project

 ✓ src/booking.test.ts (18)
 ✓ src/explain.test.ts (12)
 ✓ src/app.test.ts (1)

 Test Files  3 passed (3)
      Tests  31 passed (31)
   Start at  11:16:27
   Duration  706ms (transform 122ms, setup 0ms, collect 251ms, tests 77ms, environment 1ms, prepare 588ms)
```

Tests and checks I did not run, and why:

`npm run lint` was not run because no `lint` script or ESLint configuration exists in `project/package.json`; end-to-end browser tests were not run because no browser automation runner is installed.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | `validateExplainOutput` now accepts `"reserved"`, `"taken"`, and `"in use"`, verified by passing test `R1` in `explain.test.ts` |
| R2 | 3 | 2 | 6 | 1 | 1 | 1 | `resolveRoom` provides safe fallback `ROOMS[0]` and `formatBookingRange` removes `вЂ“` mojibake, verified by passing test `R2` in `app.test.ts` |

**Remaining limitations and trade-offs:**

The repository remains at readiness Level 0 because `package.json` still lacks a `lint` script (`1b`) and GitHub Actions CI (`3a`), and `evaluateDecision` in `App.tsx` (`R3`) still displays a validation error alongside `"Unavailable"` when `!(s < e)`.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Implement scoped bug fixes or risk mitigations inside `project/src/` without altering deterministic booking rules in `project/src/booking.ts`. |
| Isolation (branch or worktree) | Run inside a dedicated feature branch (`agent/<task>`) or isolated git worktree branched from `sis-05` with no production network access. |
| Allowed files | Only `project/src/explain.ts`, `project/src/App.tsx`, `project/src/explain.test.ts`, `project/src/app.test.ts`, and `project/README.md`. |
| Commands | Only `npm test` (`npx vitest run`) and `npm run build` (`tsc && vite build`); deployment and unapproved package installs are forbidden. |
| Time limit | Maximum 10 minutes wall-clock time per automated run and 2,000 ms timeout per explanation adapter request (`DEFAULT_TIMEOUT_MS`). |
| Prohibited operations | Never commit `.env`, API keys, tokens, `node_modules/`, or `dist/`; never run `git reset --hard`, `git push --force`, or `--prod` deploys. |
| Required artifacts | Complete `git diff` of modified files, full `npx vitest run` output showing all tests passing, and clean `npm run build` output. |
| Human approval, failure and rollback | Stop at an open Pull Request for manual diff approval by `Dias`; on test or build failure, abort and revert via `git checkout -- .`. |

### 9.2 Release decision

**Decision:** CONDITIONAL

The repository is approved for **CONDITIONAL** release because all 31 automated unit tests pass, the TypeScript and Vite production build compiles cleanly, and both top confirmed risks were mitigated below a score of 3: **R1** (strict negative synonym rejection in `project/src/explain.ts`) dropped from 6 to 2 after expanding `validateExplainOutput`, and **R2** (unsafe `ROOMS.find(...)!` lookup and `вЂ“` mojibake in `project/src/App.tsx`) dropped from 6 to 1 after adding `resolveRoom` and `formatBookingRange`. However, **R3** (missing early return on `!(s < e)` in `App.tsx`) and **R4** (missing `lint` script and CI workflow at readiness Level 0) remain open, requiring manual `npm test` and `npm run build` gates before merging future changes.

---

## 10. AI reflection

Working through SIS #05 demonstrated how structured repository customization and quantitative risk governance turn an informal AI-assisted workflow into a verifiable engineering process. At the start of the task, the Smart Campus Room Availability project had working deterministic rules in `booking.ts` and an explanation module in `explain.ts`, but it lacked a local `project/README.md` and relied on minimal agent instructions. By writing a thorough `project/AGENTS.md` covering all seven required topics and explicitly forbidding secrets, production deployments, destructive git commands, and unreviewed dependency updates, I established clear operational boundaries before involving an assistant in code modifications.

Evaluating the Strategy pattern for `booking.ts` reinforced that design patterns should solve concrete change pressure rather than add boilerplate: keeping the five pure rules as an ordered chain preserved readability and domain invariants. During the read-only AI risk review, separating candidate claims from verified facts proved essential. While the assistant accurately spotted real issues such as `R1` (rejecting valid negative synonyms like `"reserved"` in `validateExplainOutput`) and `R2` (corrupted mojibake `вЂ“` and an unsafe non-null room lookup in `App.tsx`), it also produced an unsupported claim regarding adjacent booking overlaps that the existing test suite already covered. Finally, running the readiness audit exposed that missing a `lint` script (`1b`) holds the project at Level 0, and writing failing regression tests for `R1` and `R2` before applying minimal diffs ensured every fix was backed by reproducible evidence.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Gemini web chat, 2026-12-04 |
| Exact model | Gemini 3.1 Pro |
| Prompt (summary) | Asked to draft `project/README.md`, expand `project/AGENTS.md` across all seven required topics and four forbidden actions, and evaluate whether the Strategy pattern is warranted for `availabilityReason` in `project/src/booking.ts`. |
| Output I used | Structured `project/README.md` with verified commands, seven-section `project/AGENTS.md` playbook, and the analysis concluding Strategy is not warranted for the 21-line ordered rule chain. |
| Problems I found in it | Initial `AGENTS.md` draft needed explicit wording for unreviewed dependency changes and exact alignment with `package.json` scripts. |
| Changes I made | Verified every command against `project/package.json`, refined the forbidden actions list in `project/AGENTS.md`, and wrote the final `report.md §3–§4` entries manually. |
| How I verified it | Ran `npm test` and `npm run build` inside `sis-05/project/` and checked all seven headings and forbidden rules in `project/AGENTS.md`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Gemini web chat, 2026-12-04 |
| Exact model | Gemini 3.1 Pro |
| Prompt (summary) | Sent the read-only review prompt asking for at least 5 candidate risks across correctness, maintainability, security, dependency, and agent operations with exact file/line citations and no file edits. |
| Output I used | Six candidate findings covering `App.tsx` early return (`R3`), `explain.ts` negative synonyms (`R1`), `App.tsx` non-null lookup and mojibake (`R2`), `explain.ts` XSS context, and missing `lint` script (`R4`). |
| Problems I found in it | Finding #6 claimed `overlapsAny` in `booking.ts` rejects touching adjacent bookings, which contradicted the strict inequality logic and existing tests. |
| Changes I made | Opened each cited file and line myself, labelled findings 1–3 and 5 `confirmed`, finding 4 `plausible`, and rejected finding 6 as `unsupported`. |
| How I verified it | Inspected `booking.ts:36`, `explain.ts:79-95`, `App.tsx:37,46-58,139`, ran `npm run lint` (confirmed missing), and ran `npx vitest run`. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Gemini web chat, 2026-12-04 |
| Exact model | Gemini 3.1 Pro |
| Prompt (summary) | Requested failing regression tests and minimal patches for top confirmed risks `R1` (`explain.ts` negative synonyms) and `R2` (`App.tsx` unsafe room lookup and `вЂ“` mojibake separator). |
| Output I used | Regression test `R1` in `src/explain.test.ts`, test `R2` in `src/app.test.ts`, expanded `mentionsUnavailable` in `src/explain.ts`, and `resolveRoom` / `formatBookingRange` helpers in `src/App.tsx`. |
| Problems I found in it | Running `R2` before exporting `resolveRoom` from `App.tsx` initially produced a TypeScript compile error until the export was added. |
| Changes I made | Verified both tests failed before the code changes, applied the minimal patches in `explain.ts` and `App.tsx`, and reviewed the full `git diff`. |
| How I verified it | Executed `npx vitest run` (31/31 tests passed across 3 files) and `npm run build` (clean TypeScript and Vite production build). |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 24 checks in `python tests/check_sis05.py` pass cleanly. |