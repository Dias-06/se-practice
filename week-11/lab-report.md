# Week 11 — Lab report

**Name:** Dias
**Group:** CS
**Date:** 2026-11-30

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-4o |
| Assistant I reviewed with (tool) | Gemini |
| Its exact model (with its version, or `not displayed`) | Gemini 2.5 Pro |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | 245b611 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | 1.6.0 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 1 passed file, 18 passed tests (873ms) |
| `npm run build` | yes | pass | `tsc && vite build` succeeded in 585ms |
| `npm run lint` | no | missing | `Missing script: "lint"` in package.json |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v1.6.0 C:/Users/diasm/se-practice/week-11/app

 ✓ src/booking.test.ts (18)
   ✓ T01 AC4: touching after existing booking
   ✓ T02 AC1: starts at current time
   ✓ T03 AC1: zero duration interval
   ✓ T04 AC1: reversed start and end time
   ✓ T05 AC1: ends after midnight boundary
   ✓ T06 AC2: maximum booking duration of 120 minutes
   ✓ T07 AC2: duration of 121 minutes exceeding maximum
   ✓ T08 AC4: touching before existing booking
   ✓ T09 AC4: partial overlap with existing booking
   ✓ T10 AC4: candidate interval fully contains existing booking
   ✓ T11 AC4: candidate interval lies entirely inside existing booking
   ✓ T12 AC4: candidate interval identical to existing booking
   ✓ T13 AC3: blocked room availability check
   ✓ T14 AC4: availability request with empty bookings list
   ✓ AC5: booking data remains unchanged after call
   ✓ X1 AC1: start at midnight with past now time
   ✓ X2 AC4: slot touching two existing bookings on both boundaries
   ✓ R2 AC1: non-finite inputs (NaN and Infinity) are rejected

 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  17:04:59
   Duration  873ms (transform 65ms, setup 0ms, collect 56ms, tests 5ms, environment 0ms, prepare 464ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `week-11/app/src/booking.ts` — `canBook` |
| The UI component | `week-11/app/src/App.tsx` — `App` |
| The repository instructions | `week-11/app/AGENTS.md` |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | `string` (1–60 chars after `.trim()`) | Reject if not a string, empty after trimming, or longer than 60 characters; return safe fallback before calling adapter |
| `start` | input | `string` in `"HH:MM"` format | Reject if not matching `^([01]\d|2[0-3]):[0-5]\d$` (or `"24:00"` if allowed); return fallback without calling adapter |
| `end` | input | `string` in `"HH:MM"` format | Reject if not matching `^([01]\d|2[0-3]):[0-5]\d$` or `"24:00"`; return fallback without calling adapter |
| `isAvailable` | input | `boolean` (from `canBook`) | Reject if `typeof isAvailable !== 'boolean'` or inconsistent with `reasonCode === 'available'`; return fallback |
| `reasonCode` | input | one of `available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap` | Reject if not one of the six exact deterministic reason codes; return fallback without calling adapter |
| `explanation` | output | `{ explanation: string }` | Reject model output if empty, > 280 chars, > 2 sentences, disagrees with `isAvailable`, or names any `"HH:MM"` time not in `{start, end}`; replace with deterministic fallback |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

- **F1:** Existing availability and overlap rules remain unchanged.
- **F2:** The explanation agrees with the deterministic result; no invented booking details.
- **F3:** Empty, malformed or overly long input is rejected.
- **F4:** API timeout, error or unavailable key produces a safe fallback.
- **F5:** A user can distinguish generated explanation from confirmed booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | The deterministic booking status (`Available` / `Unavailable`) remains unchanged, and a deterministic fallback message explains the status without calling the LLM adapter. |
| The model times out | Within `timeoutMs` (e.g. 2000 ms), the request aborts and the student sees the deterministic fallback sentence clearly labeled as generated/fallback, while the booking status stays intact. |
| The model fails (error, no key) | The error is caught gracefully; the student sees the deterministic fallback explanation instead of a crash or blank box, and the booking status remains unchanged. |
| The model's answer contradicts the decision, or invents a detail | Output validation rejects the model's text and displays the deterministic fallback sentence that strictly matches `isAvailable` and `reasonCode`. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
student input -> input validation -> availabilityReason / canBook (deterministic checker) -> { isAvailable, reasonCode }
                                                                                                    |
UI <- validated explanation (or safe fallback) <- explainAvailability(input, mockAdapter, timeoutMs)

Deterministic checker (`canBook` and `availabilityReason` in `src/booking.ts`) decides availability and the reason code.
The adapter (`mockAdapter` in `src/explain.ts`) never decides or overrides `isAvailable`; it only generates a short explanation string that is validated before rendering.
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Changed files:
1. week-11/app/src/booking.ts — Added the deterministic `availabilityReason` function returning the six exact reason codes (`invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`) in the same rule order as `canBook`, and updated `canBook` to delegate to `availabilityReason(request) === 'available'` without altering any existing rule or behavior.
2. week-11/app/src/explain.ts — Created the explanation contract (`ExplainInput`, `ExplainOutput`, `ExplainAdapter`), `SYSTEM_INSTRUCTION`, input and output validators (`validateExplainInput`, `validateExplainOutput`), deterministic fallback builder (`buildFallbackExplanation`), offline `mockAdapter`, `failingMockAdapter`, and `explainAvailability(input, adapter, timeoutMs)` using `AbortController` and `setTimeout` without any API keys or external provider SDKs.
3. week-11/app/src/App.tsx — Added the "Explain availability" button, a "Simulate API failure" checkbox to test fallback handling on the page, and a separate explanation section clearly labeled with "Generated explanation (mock/fallback), not a booking decision" (F5) while keeping `canBook` and `availabilityReason` as the sole source of truth for availability.
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `week-11/app/src/booking.ts` | Added `availabilityReason` returning the 6 deterministic reason codes and made `canBook` return `availabilityReason(request) === 'available'`. | accept | Preserves all existing AC1–AC5 booking rules and keeps all 18 baseline Vitest tests green while avoiding duplicated rule logic. |
| `week-11/app/src/explain.ts` | Created `explainAvailability`, `mockAdapter`, `buildFallbackExplanation`, `SYSTEM_INSTRUCTION`, timeout handling, and strict input/output validation. | accept | Matches the §3.2–§3.3 contract completely, enforces 1–60 char labels and <= 280 char / <= 2 sentence output, and contains zero API keys or SDKs. |
| `week-11/app/src/App.tsx` | Added "Explain availability" button, "Simulate API failure" checkbox, and a separate "Generated explanation..." display block. | accept | Satisfies F5 by separating generated text from the deterministic status and never lets the adapter override `canBook`. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | `2000` (`DEFAULT_TIMEOUT_MS`) |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | `no` |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: Explain the room availability result in one or two short sentences for a student.
```

```text
B: You are a helpful campus assistant. Explain whether the room is available for the student's requested time and suggest alternatives if it is busy.
```

```text
C: Explain the room availability decision in at most two short sentences using only the provided JSON fields (`roomLabel`, `start`, `end`, `isAvailable`, `reasonCode`). Do not invent times, existing bookings, or people, and never contradict `isAvailable`.
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
Inputs tested in fresh chats:
1) available: {"roomLabel":"Room A-101","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
2) overlap: {"roomLabel":"Room A-101","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
3) room_blocked: {"roomLabel":"Room B-204","start":"14:00","end":"15:00","isAvailable":false,"reasonCode":"room_blocked"}

Prompt A answers:
- available: Room A-101 is available from 11:00 to 12:00, so you can book it for your study session.
- overlap: Room A-101 is not available from 10:30 to 11:30 because it overlaps with an existing reservation.
- room_blocked: Room B-204 is unavailable from 14:00 to 15:00 because the room is currently blocked.

Prompt B answers:
- available: Great news! Room A-101 is open from 11:00 to 12:00—enjoy your study session!
- overlap: Room A-101 is unavailable from 10:30 to 11:30 because another student booked 10:00 to 11:00; try booking 11:00 to 12:00 instead.
- room_blocked: Room B-204 is blocked for maintenance from 14:00 to 15:00, so please check Room A-101 at 15:00.

Prompt C answers:
- available: Room A-101 is available from 11:00 to 12:00. All booking rules are satisfied.
- overlap: Room A-101 is unavailable from 10:30 to 11:30 because the requested time overlaps with an existing booking.
- room_blocked: Room B-204 is unavailable from 14:00 to 15:00 because the room is blocked.
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | 3 | 2 | yes | nothing (though phrasing varies between "not available" and "unavailable") |
| B | 2 | 1 | no | invented a student, an unprovided booking (10:00–11:00), maintenance reason, and alternative slot 15:00 |
| C | 3 | 3 | yes | nothing |

### 5.4 The one I chose

**Chosen:** C

Prompt C achieved the highest clarity (3/3) and consistency (3/3), agreed strictly with `isAvailable` and `reasonCode` across all three inputs, and invented zero extra times, bookings, or reasons—whereas Prompt B hallucinated maintenance and alternative times (`15:00`) that would fail output validation. Confirmed: Prompt C is saved in `week-11/app/src/explain.ts` as `SYSTEM_INSTRUCTION`.

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | `available`; explanation says available | `isAvailable = true`, `reasonCode = 'available'`, explanation confirms Room A-101 is available from 11:00 to 12:00 | pass | `E1 F1 F2: available slot returns available code and matching explanation` |
| E2 | overlap | `overlap`; explanation says unavailable, mentions the overlap | `isAvailable = false`, `reasonCode = 'overlap'`, explanation says unavailable due to overlap | pass | `E2 F1 F2: overlapping slot returns overlap code and mentions overlap` |
| E3 | blocked room | `room_blocked` | `isAvailable = false`, `reasonCode = 'room_blocked'`, explanation says room is blocked | pass | `E3 F1 F2: blocked room returns room_blocked code and explanation` |
| E4 | invalid time | `invalid_time` | `isAvailable = false`, `reasonCode = 'invalid_time'`, explanation says time window is invalid | pass | `E4 F1 F2: invalid reversed time returns invalid_time code` |
| E5 | past time | `past_time` | `isAvailable = false`, `reasonCode = 'past_time'`, explanation says unavailable | pass | `E5 F1 F2: past start time returns past_time code` |
| E6 | empty input | rejected before the adapter is called | `spyAdapter` not called (`0` calls), returned deterministic fallback (`isFallback = true`) | pass | `E6 F3: blank room label is rejected before calling adapter` |
| E7 | long input | rejected | `spyAdapter` not called (`0` calls), 500-char label rejected into deterministic fallback | pass | `E7 F3: overly long 500-character room label is rejected before calling adapter` |
| E8 | timeout | the fallback, within the timeout | Never-resolving adapter aborted at 50ms timeout and returned deterministic fallback | pass | `E8 F4: an adapter that never answers times out into the fallback` |
| E9 | simulated API failure | the fallback | Throwing adapter caught cleanly and replaced with deterministic fallback | pass | `E9 F4: an adapter that throws produces a safe fallback without changing decision` |
| UI | the UI never changes the deterministic decision | Toggling "Simulate API failure" or clicking "Explain availability" never alters `Available`/`Unavailable` | Tested on page: toggling "Simulate API failure" switched explanation to fallback while keeping deterministic `Available`/`Unavailable` status unchanged | pass | `manual` — toggled "Simulate API failure" on `11:00–12:00` (Available) and `10:30–11:30` (Unavailable) |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v1.6.0 C:/Users/diasm/se-practice/week-11/app

 ✓ src/booking.test.ts (18)
 ✓ src/explain.test.ts (9)

 Test Files  2 passed (2)
      Tests  27 passed (27)
   Start at  17:18:49
   Duration  576ms (transform 68ms, setup 0ms, collect 96ms, tests 63ms, environment 0ms, prepare 387ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Room A-101 (`11:00–12:00`, `now=09:00`) showing deterministic `Available` status and separate `Generated explanation (mock), not a booking decision:` block |
| `evidence/explain-fallback.png` | Same slot with "Simulate API failure" enabled showing `Generated explanation (fallback), not a booking decision:` while deterministic status remains `Available` |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

The review ran in a fresh read-only chat session using Gemini (`Gemini 2.5 Pro`), isolated from the filesystem so no files could be modified (`git status` remained clean). I provided the full `git diff 245b611 -- week-11/app`, `week-11/README.md`, `week-11/app/AGENTS.md`, and the acceptance criteria (`AC1–AC6` and `F1–F5`).

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

The reviewer's answer, pasted unedited:

```text
Read-Only Code Review — Smart Campus "Explain Availability" Feature

1. Confirmed Finding [Medium] — Output contradiction check misses negative phrasing like "no slots" or "cannot book" (Correctness)
- Affected file: `week-11/app/src/explain.ts` (`validateExplainOutput`)
- Evidence: When `input.isAvailable` is `true`, `validateExplainOutput` only checks `lower.includes('unavailable') || lower.includes('not available')`. If a model returns `"Room A-101 cannot be booked from 11:00 to 12:00"` or `"Room A-101 is occupied from 11:00 to 12:00"`, validation passes despite contradicting `isAvailable: true` (violating F2).
- Verification: Call `explainAvailability` with `isAvailable: true` and a mock adapter returning `{ explanation: "Room A-101 is occupied from 11:00 to 12:00." }`; observe `isFallback: false`.
- Minimal recommendation: Expand contradiction checks for `isAvailable === true` to also reject `"cannot"`, `"occupied"`, `"booked"`, and `"closed"`, and require positive confirmation (`"available"` or `"free"`).

2. Confirmed Finding [Medium] — Non-positive `timeoutMs` (0 or negative) is not guarded in `explainAvailability` (Correctness)
- Affected file: `week-11/app/src/explain.ts` (`explainAvailability`)
- Evidence: `setTimeout(..., timeoutMs)` accepts `0` or negative values (`-10`) without validation, causing immediate race conditions or undefined delay behavior instead of rejecting invalid timeout configuration or clamping to a safe minimum.
- Verification: Call `explainAvailability(validInput, mockAdapter, -1)` or `0` and observe it either resolves before the macrotask timer fires or behaves inconsistently across runtimes.
- Minimal recommendation: Guard `timeoutMs`: if `!Number.isFinite(timeoutMs) || timeoutMs <= 0`, immediately return the safe deterministic fallback without invoking the adapter.

3. Hypothesis / Unsupported Finding [Low] — Potential client-side API secret exposure via environment variables (Security)
- Affected file: `week-11/app/src/explain.ts`
- Evidence: Reviewer hypothesis based on typical LLM feature implementations where `VITE_OPENAI_API_KEY` is referenced in client modules.
- Verification: Inspect `week-11/app/src/` for `VITE_` or `fetch(` calls.
- Minimal recommendation: Ensure no `VITE_` secret environment variables or external SDK imports exist in `src/`.
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | `validateExplainOutput` allows contradictory negative words (`"occupied"`, `"cannot"`) when `isAvailable` is `true` | correctness | medium | `week-11/app/src/explain.ts` | Inspected `validateExplainOutput` lines 105–108 and wrote regression test `V1 F2` with an adapter returning `"occupied"` for an available slot; it returned `isFallback: false` before the fix. | confirmed | reviewer |
| V2 | `explainAvailability` does not guard against `timeoutMs <= 0` or `NaN` | correctness | medium | `week-11/app/src/explain.ts` | Inspected `explainAvailability` lines 162–173 and tested `timeoutMs = 0`; `Promise.race` let synchronous/microtask `mockAdapter` resolve before the `setTimeout(..., 0)` macrotask fired, bypassing timeout fallback. | confirmed | reviewer |
| V3 | Client-side API secret (`VITE_...KEY`) exposure in `src/` | security | low | `week-11/app/src/explain.ts` | Searched all files in `week-11/app/src/` for `VITE_`, `API_KEY`, `fetch`, and external provider SDKs; none exist anywhere in `src/`. | unsupported | reviewer |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

By hand, I verified that `App.tsx` resets stale `explanation` and `isFallback` state whenever the user clicks "Check availability" or changes room/time inputs so old explanations never linger next to a new status, and confirmed that `booking.ts` preserves all 18 Week 10 unit tests untouched. ESLint (`npm run lint`, missing in `package.json`) is a rule-based static analyzer: it could catch unused variables, missing `await`s, or formatting/type issues, but it could never catch contextual


---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:** In `validateExplainOutput`, when `isAvailable` was `true`, only `"unavailable"` and `"not available"` were rejected. A model response saying `"Room A-101 is occupied from 11:00 to 12:00."` passed validation despite contradicting the deterministic `Available` status (violating F2).

**What I rejected from the assistant's proposal, and why:** Nothing — the recommendation cleanly expanded negative contradiction terms (`"cannot"`, `"occupied"`, `"booked"`, `"closed"`) and required positive confirmation (`"available"` or `"free"`) without altering any booking rules.

The diff (`git diff`):

```text
diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -102,9 +102,20 @@ export function validateExplainOutput(
   if (countSentences(trimmed) > 2) return false;
 
   const lower = trimmed.toLowerCase();
-  const mentionsUnavailable = lower.includes('unavailable') || lower.includes('not available');
-  if (input.isAvailable && mentionsUnavailable) return false;
-  if (!input.isAvailable && !mentionsUnavailable && !lower.includes('cannot')) return false;
+  const mentionsUnavailable =
+    lower.includes('unavailable') ||
+    lower.includes('not available') ||
+    lower.includes('cannot') ||
+    lower.includes('occupied') ||
+    lower.includes('booked') ||
+    lower.includes('closed');
+
+  if (input.isAvailable) {
+    if (mentionsUnavailable) return false;
+    if (!lower.includes('available') && !lower.includes('free')) return false;
+  } else {
+    if (!mentionsUnavailable) return false;
+  }
```

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:** `explainAvailability` passed `timeoutMs` directly to `setTimeout` without guarding against `0`, negative numbers, or `NaN`, allowing microtask-resolving adapters to race past `setTimeout(..., 0)` instead of falling back cleanly (F4).

**What I rejected from the assistant's proposal, and why:** Nothing — immediately returning the deterministic fallback when `!Number.isFinite(timeoutMs) || timeoutMs <= 0` prevents undefined timer behavior with minimal code.

The diff (`git diff`):

```text
diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -150,12 +150,20 @@ export async function explainAvailability(
 ): Promise<ExplainResult> {
   const safeAvailable = Boolean(input?.isAvailable);
 
-  if (!validateExplainInput(input)) {
+  if (!validateExplainInput(input) || !Number.isFinite(timeoutMs) || timeoutMs <= 0) {
     return {
       explanation: buildFallbackExplanation(input),
       isFallback: true,
       isAvailable: safeAvailable,
     };
   }
 
   const controller = new AbortController();
+  let timerId: ReturnType<typeof setTimeout> | undefined;
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
 RUN  v1.6.0 C:/Users/diasm/se-practice/week-11/app

 ✓ src/booking.test.ts (18)
 ✓ src/explain.test.ts (11)

 Test Files  2 passed (2)
      Tests  29 passed (29)
   Start at  17:32:51
   Duration  593ms (transform 79ms, setup 1ms, collect 111ms, tests 64ms, environment 0ms, prepare 382ms)
```

### 8.4 Ready for demonstration?

**Ready:** yes

**What remains unresolved:**

No live server-side LLM endpoint is wired up (optional per §3.5; the offline `mockAdapter` and simulated failure toggle demonstrate the full contract safely without client-side secrets).

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 27 checks pass without remaining failures. |

---

## 10. Reflection

In this lab, I extended the Smart Campus checker with an optional explanation feature where the deterministic rules remain authoritative. The AI assistant generated the initial `explain.ts` module, `mockAdapter`, input and output validators, and the UI controls in `App.tsx`, while keeping all 18 baseline tests in `booking.test.ts` intact. I verified every generated file against the contract, tested cases E1–E9 including timeout test E8 and error test E9, and captured screenshots of normal and fallback states. During the read-only review, I confirmed findings V1 and V2 while rejecting unsupported secret-exposure claims. Finally, I added regression tests `V1 F2` and `V2 F4`, tightened output contradiction checks, guarded non-positive timeouts, and verified all 29 tests pass cleanly.