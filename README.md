# Contacts & Tasks Manager

This is a small Next.js 14 + TypeScript app I built for an internship task. It keeps more than ten thousand contacts in memory and lets a user attach tasks to each contact. Everything runs locally, so there is no external database to set up.

## What the app can do

- show contacts with search, sorting, and basic pagination
- select a contact and manage their tasks (create, edit, toggle, delete) with optimistic updates
- stay usable when nothing matches the search by showing empty, loading, and error states with retry
- keep navigation accessible with ARIA labels, focus styles, and keyboard shortcuts
- keep rendering fast with memoized components and limited page sizes

## Getting started

Requirements: Node.js 18 or newer and npm.

```
git clone https://github.com/Kulzum624/Next.js-Technical-Assessment.git
cd intern-assesment
npm install
npm run dev
```

Open http://localhost:3000 after the dev server starts. For a production build run `npm run build` followed by `npm start`.

## Useful scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | start the normal dev server |
| `npm run dev:test` | start the dev server with simulated failures disabled (used by Playwright) |
| `npm run build` | create the production build |
| `npm test` | run Jest unit and component tests |
| `npm run test:e2e` | run the Playwright end to end test (spins up `dev:test`) |
| `npm run lint` | check ESLint rules |
| `npm run format` | format with Prettier |

## Files to know

- `app/` contains the App Router pages and global styles
- `components/` has the table, forms, states, and task widgets
- `hooks/` includes `useContacts` and `useTasks`
- `lib/data.ts` keeps the in-memory contacts and tasks plus the fake API
- `__tests__/` holds Jest unit and component tests, `e2e/` holds the Playwright spec
- `ADR.md` and `LOG.md` describe the decisions and the build timeline

## Feature summary

- contacts table with search, sort, pagination, and keyboard selection
- task panel with optimistic CRUD actions, inline editing, and confirmations
- empty, loading, and error states with retry buttons
- performance basics (React.memo, useMemo, limited page size)
- tests: Jest for units/components/hooks and Playwright for the main flow

## Trade-offs

- everything is stored in memory, so refreshing the page clears tasks and contacts
- pagination is fixed at 20 rows per page (simpler than virtualized scrolling)
- simulated API failures are on by default but can be disabled through the env flags used in `npm run dev:test`
- optimistic updates add some complexity but keep the UI responsive

## Deliverables

This repository includes the code, `README.md`, `ADR.md`, `LOG.md`, and the full Jest and Playwright test suites.
