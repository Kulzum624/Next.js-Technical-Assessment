# Development Log

I wrote this app as a small assesment of the internship. These are my own notes so I can remember what happened.


created the Next.js workspace, added TypeScript, Tailwind, ESLint, Prettier, Jest, and Playwright. Verified that `npm run dev` worked and pushed the starter layout.

built the mock data helpers that make more than ten thousand contacts, then wired the contacts table with search, sorting, pagination, and keyboard support.
 
added the tasks panel with create, edit, toggle, delete, and optimistic updates. Also wrote the empty, loading, and error states so the screen never feels blank.

Finished the accessibility pass (labels, focus, table semantics). Wrote Jest tests for the data helpers, form, and hooks. Recorded an end to end flow with Playwright.

Stabilized Playwright by turning off simulated failures during tests and fixing the Add Task button label. Cleaned up the docs (README, ADR, LOG) and reran all tests to make sure they pass.

