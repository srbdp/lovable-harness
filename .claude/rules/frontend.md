---
paths:
  - "src/**/*.tsx"
  - "src/**/*.jsx"
  - "src/**/*.css"
---
# Frontend Conventions

## Component Architecture
- Use shadcn/ui components from `src/components/ui/` — never build custom versions of existing shadcn components
- Use the `cn()` utility from `src/lib/utils.ts` for conditional classes
- Keep components under 150 lines — split if larger
- One component per file, named export matching filename

## Styling
- Tailwind utility classes only — no inline styles, no CSS modules
- Use design tokens via CSS custom properties: `hsl(var(--primary))`, not `#3b82f6`
- Mobile-first: start with mobile layout, add `md:` and `lg:` breakpoints
- Use shadcn/ui variants (variant="destructive") not custom color overrides

## Data Flow
- Components → Custom Hooks → Services → Supabase Client
- Never call Supabase directly from components — always go through a service
- Use @tanstack/react-query for server state (queries, mutations, caching)
- Use React state/context for UI state only

## Accessibility
- Use semantic HTML: `<nav>`, `<main>`, `<section>`, `<article>`, not divs-for-everything
- All interactive elements must be keyboard accessible
- Images need alt text, form inputs need labels
- Use Radix UI primitives (via shadcn) — they handle a11y automatically
