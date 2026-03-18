# CLAUDE.md

## Project Overview
Lovable Harness — an opinionated Claude Code harness for building full-stack web apps with the Lovable stack (React + Vite + TypeScript + Tailwind + shadcn/ui + Supabase). Optimizes for rapid iteration with safety guardrails.

## Tech Stack
- React 18, TypeScript, Vite
- Tailwind CSS, shadcn/ui (Radix UI primitives)
- Supabase (Auth + Postgres DB + Edge Functions + Storage)
- React Router DOM (client routing)
- @tanstack/react-query (server state)
- Zod (validation), React Hook Form (forms)

## Architecture
2.5-tier architecture. Blue Zone (browser: `src/`) handles UI and client logic. Red Zone (`supabase/functions/`) handles server-side logic via Edge Functions. Supabase provides the managed tier: database, auth, storage, and realtime.
Full architecture: `docs/ARCHITECTURE.md`
Design decisions and constraints: `docs/DESIGN_DECISIONS.md`

## Key Design Decisions
- Design tokens, not hardcoded colors — all colors via CSS custom properties for themeable, consistent UI
- RLS-first security — Row Level Security on every table; the anon key is publishable because RLS enforces access
- Service layer pattern — Components → Hooks → Services → Supabase client. No direct DB calls from components.
- Fixed stack, no extra deps — approved dependency list enforced by hooks. No Redux, no CSS frameworks beyond Tailwind.

## Repository Map

### Source Documents
- `inputs/` — PRD, specs, and source documents that drive development. Add your PRD here first.
- `docs/specs/` — Product specifications and acceptance criteria. Break the PRD into buildable specs.
- `docs/references/` — External reference materials (llms.txt files, API docs, library docs).

### Architecture & Decisions
- `docs/ARCHITECTURE.md` — System design and component map. Read before making structural changes; update when the architecture evolves.
- `docs/DESIGN_DECISIONS.md` — Non-obvious constraints and rationale. Update when you make a surprising or non-obvious choice.
- `layers.json` — Machine-enforced layer boundaries. Defines which layers can depend on which. Enforced by `tests/structural/layers.test.ts`. Generate with `claude -a architect "define layers"`.

### Quality & Learning
- `docs/QUALITY_SCORECARD.md` — Quality grades by domain (test coverage, type safety, etc.). Review periodically; target weak areas with `/improve`.
- `docs/LEARNINGS.md` — Problem/fix log. When you engineer a solution to a failure (hook, rule, test), log it here so it compounds.
- `docs/TECH_DEBT.md` — Explicit tech debt tracker. Log debt when you create it; resolve entries when you fix it.

### Planning
- `docs/plans/TEMPLATE.md` — Template for execution plans.
- `docs/plans/active/` — Plans currently being executed. For complex features, create a plan here before coding.
- `docs/plans/completed/` — Finished plans. Move here when done.

### Code & Tests
- `tests/unit/` — Unit tests, co-located pattern: `Component.tsx` → `Component.test.tsx`
- `tests/e2e/` — End-to-end tests
- `tests/fixtures/` — Shared test data
- `tests/structural/` — Architecture boundary tests (auto-enforces `layers.json` when present)

### Harness Configuration
- `.claude/settings.json` — Hooks (format, typecheck, git safety, dependency gating, color warnings)
- `.claude/rules/` — Path-scoped rules (workflow, testing, git safety, frontend, supabase, design system, dependencies, secrets, SEO)
- `.claude/skills/improve/` — Closed-loop optimization skill
- `.claude/agents/security-reviewer.md` — Security-focused code review (OWASP + RLS + zone separation)
- `.claude/agents/doc-gardener.md` — Documentation staleness auditor
- `.claude/agents/architect.md` — Layer boundary and security zone analyzer
- `.claude/agents/design-system-reviewer.md` — Design token and component compliance reviewer

## Available Tools

### Built-in Skills
- `/simplify` — Code quality review (reuse, clarity, efficiency)
- `/pr-review-toolkit:review-pr` — Comprehensive pre-merge PR review

### Custom Skills
- `/improve` — Closed-loop optimization. Give it a mechanical metric (e.g., "increase test coverage from 72% to 90%") and it iterates autonomously. See `.claude/skills/improve/references/` for protocol details.

### Agents
- `security-reviewer` — Security-focused code review (injection, auth, RLS, zone separation)
- `doc-gardener` — Documentation staleness auditor
- `architect` — Analyzes codebase structure, validates layer boundaries and Blue/Red zone separation
- `design-system-reviewer` — Audits components for design token compliance, sizing, accessibility
- Agent teams — For larger tasks, spawn a team where each builder gets its own worktree.

## Development Rules
- Simplicity first — complexity adds bug vectors
- Test before code — write tests BEFORE implementation
- One change at a time — atomic, bisectable commits
- Verify everything — if a machine can check it, don't rely on judgment

## Mandatory Code Change Workflow
**TWO-TRACK system based on change complexity.**

### Quick Track — bug fixes, small tweaks, single-file changes
1. Create branch: `git checkout -b fix/<name>`
2. Make the change
3. Run tests: `npm run test`
4. Commit with descriptive message
5. Merge to main: `git checkout main && git merge fix/<name>`
6. Delete branch: `git branch -d fix/<name>`

### Full Track — new features, multi-file changes, architectural work
1. Create worktree: `git worktree add .claude/worktrees/<name> -b <name>`
2. Write failing tests first, then implement
3. Run `/simplify` for code quality review
4. Run `/pr-review-toolkit:review-pr` for pre-merge validation
5. Merge to main: `cd` back to main, `git merge <name>`
6. Clean up: `git worktree remove .claude/worktrees/<name>`

## Commands
- `npm run dev` — start Vite dev server
- `npm run test` — run Vitest unit tests
- `npm run build` — production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript type check

## Compaction Instructions
When compacting, always preserve: the current task objective, all modified file paths, test commands and their results, architectural constraints from this file, and any unresolved errors. Before compaction, write current progress and state to `docs/plans/active/` so it survives context window resets.
