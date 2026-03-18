# Quality Scorecard

Track quality across Lovable-specific domains. Run `/improve` against weak areas.

---

| Domain | Grade | Last Checked | Target | Verify Command |
|--------|-------|-------------|--------|----------------|
| Test coverage | - | - | 80%+ services, 60%+ components | `npm test -- --coverage` |
| Type safety | - | - | 0 errors | `npm run typecheck` |
| Build health | - | - | Clean build | `npm run build` |
| Lint cleanliness | - | - | 0 warnings | `npm run lint` |
| Design tokens | - | - | 0 hardcoded colors | `npx vitest run tests/structural/lovable-conventions.test.ts` |
| RLS coverage | - | - | All tables have RLS | Check Supabase dashboard |
| Component size | - | - | All under 150 lines | `npx vitest run tests/structural/lovable-conventions.test.ts` |
| Accessibility | - | - | No a11y violations | `claude -a design-system-reviewer "review all components"` |
| Zone separation | - | - | No cross-zone imports | `claude -a architect "check security zones"` |
| Documentation | - | - | Current with code | `claude -a doc-gardener "audit all docs"` |

---

## Grading Scale

| Grade | Meaning |
|-------|---------|
| A | Excellent — meets or exceeds target |
| B | Good — minor gaps, no blockers |
| C | Needs work — known gaps affecting quality |
| D | Poor — active problems, should be addressed soon |
| F | Broken — immediate attention required |

## How to Use

1. Run the verify command for each domain
2. Update the grade and date
3. For any domain at C or below, run `/improve` with a mechanical metric
4. Log improvement session results in the domain's notes
