## What

<!-- One-sentence summary of the change -->

## Why

<!-- Link to spec, issue, or brief rationale -->

## How

<!-- Brief description of the approach taken -->

## Testing

- [ ] Unit tests added/updated
- [ ] Manual testing performed
- [ ] Tested on mobile viewport
- [ ] Tested in both light and dark mode

## Checklist

### Security
- [ ] No hardcoded secrets or credentials
- [ ] No service role key in Blue Zone (src/)
- [ ] RLS policies added for new tables
- [ ] Auth checks in place for protected routes

### Design System
- [ ] No hardcoded colors (uses design tokens)
- [ ] Components under 150 lines
- [ ] Mobile-first responsive design
- [ ] Semantic HTML elements used

### Code Quality
- [ ] No unjustified new dependencies
- [ ] Service layer pattern followed (Components → Hooks → Services)
- [ ] Types defined for all data structures
- [ ] Docs updated if behavior changed
- [ ] Tests pass locally (`npm test`)
