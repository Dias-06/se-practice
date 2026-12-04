### AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**). You are responsible for the accuracy, testing and integrity of everything you submit, including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Gemini | Gemini 3.1 Pro (web chat) | Drafting `project/README.md`, improving `project/AGENTS.md`, evaluating Strategy pattern decision (`report.md §4`) | none directly — I reviewed and edited `sis-05/project/README.md`, `sis-05/project/AGENTS.md`, and `sis-05/report.md` manually |
| Gemini | Gemini 3.1 Pro (web chat) | Read-only risk review of `App.tsx`, `booking.ts`, `explain.ts`, and `package.json` (`report.md §5`) | none — read-only chat review with pasted code |
| Gemini | Gemini 3.1 Pro (web chat) | Proposing regression tests and minimal patches for risks `R1` and `R2` (`report.md §8`) | none directly — I applied and verified the changes in `explain.ts`, `explain.test.ts`, `App.tsx`, and `app.test.ts` locally |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes / no

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Reviewed every diff in project/src/explain.ts, explain.test.ts, App.tsx, app.test.ts, README.md, and AGENTS.md before committing. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** I pasted it
<!-- Pasted project/AGENTS.md into the web chat prompt for the read-only review and mitigation steps. -->

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement, written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
none

Signed: Dias
Date: 2026-12-04