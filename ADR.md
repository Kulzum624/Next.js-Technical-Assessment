# Architecture Notes

## Framework

- Picked Next.js 14 with the App Router because that is the current default.
- Wrote everything in TypeScript so the types help me while coding.

## Styling

- Used Tailwind CSS because it was the fastest way for me to keep the layout consistent without writing separate CSS files.

## Data layer

- Stored contacts and tasks in memory since the assessment does not allow a real database.
- Added a flag to simulate API failures but I can turn it off for tests.

## State handling

- Stayed with React hooks (useContacts and useTasks).
- the mock API waits a little.

## Lists

- Chose classic pagination (20 rows per page). Virtualized scrolling felt harder to test and harder for screen readers.

## Accessibility

- Every button, input, and row has labels so I can tab through the app.

## Testing

- Jest with Testing Library for units and components.
- Playwright for one end to end flow that covers contacts plus tasks.
