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
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | |
| The timeout (milliseconds) | |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: (paste here)
```

```text
B: (paste here)
```

```text
C: (paste here)
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
(paste here)
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | | | | |
| B | | | | |
| C | | | | |

### 5.4 The one I chose

**Chosen:** A / B / C

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | | | | |
| E2 | overlap | | | | |
| E3 | blocked room | | | | |
| E4 | invalid time | | | | |
| E5 | past time | | | | |
| E6 | empty input | | | | |
| E7 | long input | | | | |
| E8 | timeout | | | | |
| E9 | simulated API failure | | | | |
| UI | the UI never changes the deterministic decision | | | | |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
(paste here)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | |
| `evidence/explain-fallback.png` | |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
(paste here)
```

The reviewer's answer, pasted unedited:

```text
(paste here)
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | | | | | | | |
| V2 | | | | | | | |
| V3 | | | | | | | |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
(paste here)
```

### 8.4 Ready for demonstration?

**Ready:** yes / no

**What remains unresolved:**

<!-- Write below this line -->

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->
