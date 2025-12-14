# Architecture Decision Records (ADR)

This document records the architectural decisions made during the development of the Contacts & Tasks Manager application.

## ADR-001: Next.js 14 App Router

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need to build a modern React application with server-side capabilities.

**Decision:** Use Next.js 14 with App Router instead of Pages Router.

**Rationale:**
- App Router is the recommended approach for new Next.js projects
- Better support for React Server Components (future-proof)
- Improved file-based routing with layouts
- Better TypeScript integration
- Modern data fetching patterns

---

## ADR-002: TypeScript

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need type safety and better developer experience.

**Decision:** Use TypeScript throughout the project.

**Rationale:**
- Type safety catches errors at compile time
- Better IDE support and autocomplete
- Self-documenting code with types
- Required by the assessment

**Consequences:**
- ✅ Reduced runtime errors
- ✅ Better code maintainability
- ⚠️ Slightly more verbose code
- ⚠️ Additional compilation step

---

## ADR-003: In-Memory Data Storage

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** No external database allowed per requirements. Need to store 10k+ contacts.

**Decision:** Use in-memory JavaScript arrays with simulated API delays.

**Rationale:**
- Meets requirement of no external DB
- Simple to implement and test
- Fast for demo purposes
- Can easily be replaced with real API later

**Alternatives Considered:**
1. **LocalStorage:** Would persist data but limited storage (5-10MB)
2. **IndexedDB:** More complex, overkill for assessment
3. **JSON file:** Would require file system access

**Consequences:**
- ✅ Simple implementation
- ✅ Fast performance
- ❌ Data lost on page refresh (acceptable for assessment)
- ❌ Not suitable for production without persistence layer

---

## ADR-004: React Hooks for State Management

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need to manage contacts and tasks state efficiently.

**Decision:** Use custom React hooks (useContacts, useTasks) instead of external state management library.

**Rationale:**
- No additional dependencies
- Sufficient for current requirements
- Follows React best practices
- Easier to understand and maintain

**Alternatives Considered:**
1. **Redux:** Overkill for this application size
2. **Zustand:** Lightweight but unnecessary complexity
3. **Context API:** Could work but hooks are more flexible

**Consequences:**
- ✅ Simple and maintainable
- ✅ No external dependencies
- ⚠️ Could become complex if app grows significantly
- ⚠️ State logic tied to components

---

## ADR-005: Tailwind CSS

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need consistent styling with good developer experience.

**Decision:** Use Tailwind CSS for styling.

**Rationale:**
- Rapid UI development
- Consistent design system
- Utility-first approach
- Great documentation
- Purging unused styles reduces bundle size

**Alternatives Considered:**
1. **CSS Modules:** More traditional, requires separate CSS files
2. **Styled Components:** Runtime overhead, more complex
3. **Material-UI:** Would add significant bundle size

**Consequences:**
- ✅ Fast development
- ✅ Consistent design
- ✅ Small bundle size (with purging)
- ⚠️ Learning curve for utility classes
- ⚠️ Can become verbose for complex styles

---

## ADR-006: Optimistic UI Updates

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need immediate feedback for user actions, especially with simulated API delays.

**Decision:** Implement optimistic updates for all task operations (create, update, delete, toggle).

**Rationale:**
- Better user experience with immediate feedback
- Required by assessment
- Handles API failures gracefully with rollback
- Reduces perceived latency

**Implementation:**
- Update UI immediately
- Make API call in background
- Rollback on error
- Show error message if rollback occurs

**Consequences:**
- ✅ Excellent user experience
- ✅ Feels fast and responsive
- ⚠️ More complex error handling
- ⚠️ Need to maintain original state for rollback

---

## ADR-007: Pagination vs Virtualization

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need to display 10k+ contacts efficiently.

**Decision:** Use pagination (20 items per page) instead of virtualization.

**Rationale:**
- Simpler implementation
- Better for accessibility (screen readers)
- Easier to understand for users
- 20 items per page is manageable for DOM
- Pagination is more familiar UX pattern

**Alternatives Considered:**
1. **Virtualization (react-window):** Would show all items but only render visible ones
   - Pros: Can see all items, smooth scrolling
   - Cons: More complex, accessibility challenges, harder to implement search

**Consequences:**
- ✅ Simple and maintainable
- ✅ Better accessibility
- ✅ Familiar UX pattern
- ⚠️ Users need to navigate pages
- ⚠️ Can't see all contacts at once

---

## ADR-008: Component Memoization Strategy

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need to optimize re-renders for performance.

**Decision:** Use React.memo for all list items and form components, useMemo for expensive computations.

**Rationale:**
- Prevents unnecessary re-renders
- Simple to implement
- Good performance gains with minimal effort
- Required by assessment

**Implementation:**
- Memoize ContactRow, TaskItem, SearchBar, etc.
- useMemo for pagination calculations
- Careful with dependency arrays

**Consequences:**
- ✅ Better performance
- ✅ Fewer unnecessary re-renders
- ⚠️ Need to be careful with props (avoid object/array literals)
- ⚠️ Slight memory overhead

---

## ADR-009: Error Handling Strategy

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need to handle API failures gracefully with retry functionality.

**Decision:** Implement error states with retry buttons, optimistic updates with rollback.

**Rationale:**
- Required by assessment
- Better user experience
- Clear error communication
- Allows users to recover from errors

**Implementation:**
- ErrorState component with retry button
- Try-catch in hooks
- Rollback optimistic updates on error
- Show error messages to users

**Consequences:**
- ✅ Graceful error handling
- ✅ Users can recover from errors
- ✅ Clear error communication
- ⚠️ More code complexity
- ⚠️ Need to test error scenarios

---

## ADR-010: Testing Strategy

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need comprehensive testing as per requirements.

**Decision:** Use Jest + React Testing Library for unit/component tests, Playwright for e2e tests.

**Rationale:**
- Jest is standard for React testing
- React Testing Library encourages good practices
- Playwright is modern and reliable
- Good coverage of testing needs

**Test Coverage:**
- Unit tests for data layer
- Component tests for UI components
- Hook tests for custom hooks
- E2E test for critical user flows

**Consequences:**
- ✅ Good test coverage
- ✅ Confidence in code quality
- ⚠️ Time investment in writing tests
- ⚠️ Need to maintain tests as code changes

---

## ADR-011: Accessibility Approach

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need to ensure application is accessible.

**Decision:** Implement ARIA labels, keyboard navigation, semantic HTML, and focus management.

**Rationale:**
- Required by assessment
- Right thing to do
- Better for all users
- Legal/compliance considerations

**Implementation:**
- ARIA labels on all interactive elements
- Keyboard navigation (Enter/Space)
- Semantic HTML (table, button, form)
- Visible focus indicators
- Screen reader friendly

**Consequences:**
- ✅ Accessible to all users
- ✅ Better UX overall
- ✅ Compliance with standards
- ⚠️ Additional development time
- ⚠️ Need to test with screen readers

---

## ADR-012: Simulated API Failures

**Status:** Accepted  
**Date:** 2024-01-XX  
**Context:** Need to test error handling without real API failures.

**Decision:** Implement 10% random failure rate in data layer.

**Rationale:**
- Tests error handling in real scenarios
- Demonstrates resilience
- Can be easily disabled for production

**Implementation:**
- `shouldFail()` function with 10% chance
- Applied to all API calls
- Can be adjusted or disabled

**Consequences:**
- ✅ Tests error handling
- ✅ Demonstrates robustness
- ⚠️ Can be annoying during development
- ⚠️ May need to adjust rate

---

## Summary

All architectural decisions were made with the following priorities:
1. Meeting assessment requirements
2. Code quality and maintainability
3. User experience
4. Performance
5. Accessibility

The architecture is designed to be:
- **Simple:** Easy to understand and maintain
- **Scalable:** Can grow with additional features
- **Testable:** Good test coverage
- **Accessible:** Works for all users
- **Performant:** Fast and responsive


