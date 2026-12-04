# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in `sis-05/project/`. Read this file before modifying any code.

## Purpose

Smart Campus Room Availability is a React + TypeScript web application (Vite) that evaluates whether a study room is free for a requested time window using deterministic booking rules (`canBook` / `availabilityReason`) and generates a validated two-sentence explanation (`explainAvailability`). Use fictional rooms and synthetic bookings only.

## Architecture

* `src/booking.ts` — Authoritative deterministic booking rule engine (`canBook`, `availabilityReason`, `ReasonCode`).
* `src/explain.ts` — Explanation contract (`ExplainInput`, `ExplainOutput`, `ExplainAdapter`), input/output validators, timeout handling, deterministic fallback builder, and mock adapters (`mockAdapter`, `failingMockAdapter`).
* `src/App.tsx` — React UI for selecting a room, entering times, running availability checks, and triggering explanations.
* `src/index.css` — Responsive styles for desktop and mobile viewports.
* `src/booking.test.ts` & `src/explain.test.ts` — Automated Vitest unit test suites.

## Setup

1. Ensure Node.js (v18+) and npm are installed.
2. Install dependencies from `sis-05/project/`:
   ```bash
   npm install
   ```
3. Run the local development server with `npm run dev` or run tests with `npm test`.

## Safe commands

Every command below exists in `package.json` and is safe to run locally:

* `npm test` — Runs the full Vitest suite once (`vitest run`).
* `npm run build` — Runs TypeScript type checking (`tsc`) and builds the Vite bundle (`vite build`).
* `npm run dev` — Starts the local Vite development server.
* `npm run preview` — Previews the local production build.

## Coding conventions

* Keep deterministic booking rules strictly inside `src/booking.ts`; never let UI components or explanation adapters override `canBook`.
* Keep `canBook` pure: never mutate the `bookings` array passed in `BookingRequest`.
* Treat all user strings (`roomLabel`) and adapter responses as untrusted data; validate length, time format, and consistency before displaying.
* Keep TypeScript `strict` mode clean with zero compiler errors.

## Test expectations

* All existing tests in `src/booking.test.ts` and `src/explain.test.ts` must continue to pass.
* Any new bug fix or risk mitigation must include a targeted automated test in `src/*.test.ts` named after the risk ID (e.g. `test('R1 ...')`) that fails before the fix and passes after it.
* Both `npm test` and `npm run build` must succeed before proposing a change for review.

## Forbidden actions

* **Secrets:** Never commit API keys, tokens, credentials, real personal data, or `.env` files.
* **Production deploys:** Never deploy to production or run external deployment commands (e.g., `netlify deploy --prod`, `vercel --prod`).
* **Destructive commands:** Never run destructive filesystem or git commands (`rm -rf`, `git reset --hard`, `git push --force`, or deleting baseline files).
* **Unreviewed dependency changes:** Never add, remove, or upgrade packages in `package.json` or modify `package-lock.json` without explicit human review and approval.