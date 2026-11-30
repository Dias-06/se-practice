# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-4o | the feature: mock adapter, explain.ts, the button (Task 3) | `week-11/app/src/booking.ts`, `week-11/app/src/explain.ts`, `week-11/app/src/App.tsx` |
| ChatGPT | GPT-4o | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Gemini | Gemini 2.5 Pro | read-only agentic review (Task 6) | none — "Do not edit files" |
| ChatGPT | GPT-4o | the two fixes (Task 7) | `week-11/app/src/explain.ts`, `week-11/app/src/explain.test.ts` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes

**I labelled every finding in §7.3 after verifying it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
Used Gemini (Gemini 2.5 Pro) to check TypeScript compiler errors and verify formatting in `lab-report.md` and `submission.yml`.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes

**Anything I accepted from the AI without fully understanding it:**
None — I inspected every function in `booking.ts`, `explain.ts`, `App.tsx`, and all 29 Vitest tests before committing.

Signed: Dias
Date: 2026-11-30
