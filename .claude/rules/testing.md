---
paths:
  - "src/**"
  - "tests/**"
  - "supabase/functions/**"
---
# Testing Conventions

- Use Vitest for unit tests, React Testing Library for component tests
- Write tests BEFORE implementation — tests define the spec
- Run `npm run test` after every change
- Co-locate test files: `Component.tsx` → `Component.test.tsx`
- Mock Supabase client in tests — never hit real database
- Test user interactions, not implementation details (query by role, not class)
- For Edge Functions, test the request/response contract
- Minimum coverage target: 80% for services, 60% for components
