# Lovable Harness

An opinionated Claude Code harness for building full-stack web apps with the Lovable stack: React + Vite + TypeScript + Tailwind CSS + shadcn/ui + Supabase.

Provides structure, safety guardrails, and automated workflows so Claude Code can build production-quality apps with minimal supervision.

## Prerequisites

- Node.js 20+
- npm
- Supabase CLI (optional, for local development with `supabase start`)

## Quick Start

### New Project (recommended)

```bash
# 1. Clone the harness as your new project
git clone https://github.com/srbdp/lovable-harness.git my-app
cd my-app

# 2. Remove the harness git history and start fresh
rm -rf .git
git init

# 3. Copy scaffold files to project root (this is your starter code)
cp -r scaffold/* .
cp scaffold/.env.example .

# 4. Set up Supabase credentials
#    Create a project at https://supabase.com, then:
cp .env.example .env
#    Edit .env with your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY

# 5. Install dependencies and verify setup
npm install
bash init.sh

# 6. Start building
npm run dev
```

The `scaffold/` directory stays as a reference. Your working code lives at the root alongside the harness files.

### Existing Project

If you already have a Lovable-stack project, copy just the harness files (not scaffold):
```bash
git clone https://github.com/srbdp/lovable-harness.git /tmp/lovable-harness
cp -r /tmp/lovable-harness/{CLAUDE.md,.claude,.prettierrc,layers.json,components.json,docs,tests,inputs,.github,init.sh} your-project/
rm -rf /tmp/lovable-harness
```

## What's Included

### Root Files
| File | Purpose |
|------|---------|
| `CLAUDE.md` | Main instructions for Claude Code — project overview, rules, workflow |
| `.prettierrc` | Code formatting configuration |
| `.gitignore` | Git ignore rules for Vite + Supabase projects |
| `init.sh` | One-time setup script (git init, npm install, initial commit) |

### `.claude/` — Harness Configuration
| File | Purpose |
|------|---------|
| `settings.json` | Hooks: git safety, secrets blocking, dependency gating, prettier, color warnings, typecheck, lint |
| `rules/workflow.md` | Two-track code change workflow (Quick Track / Full Track) |
| `rules/testing.md` | Vitest + React Testing Library conventions |
| `rules/git-safety.md` | Git safety rules (no force push, no amend, stage by name) |
| `rules/error-handling.md` | Error handling patterns |
| `rules/secrets.md` | Secrets management (Supabase-aware: publishable vs secret keys) |
| `rules/dependencies.md` | Fixed dependency list — no unapproved packages |
| `rules/frontend.md` | Component architecture, styling, data flow conventions |
| `rules/supabase.md` | Supabase client usage, RLS, Edge Functions, auth patterns |
| `rules/design-system.md` | Design tokens, typography, spacing, dark mode |
| `rules/seo.md` | SEO and semantic HTML conventions |
| `agents/architect.md` | Layer boundary and security zone analyzer |
| `agents/security-reviewer.md` | Security review (OWASP + RLS + zone separation) |
| `agents/doc-gardener.md` | Documentation staleness auditor |
| `agents/design-system-reviewer.md` | Design system compliance reviewer |
| `skills/improve/` | Closed-loop optimization skill with protocol and metrics guide |

### `docs/` — Project Documentation
| File/Dir | Purpose |
|----------|---------|
| `ARCHITECTURE.md` | System design and component map |
| `DESIGN_DECISIONS.md` | Non-obvious constraints and rationale |
| `QUALITY_SCORECARD.md` | Quality grades by domain |
| `LEARNINGS.md` | Problem/fix log (compounds across sessions) |
| `TECH_DEBT.md` | Explicit tech debt tracker |
| `plans/` | Execution plans (template, active, completed) |

### `scaffold/` — Starter Project Files
Copy these into your project root for a fresh start. Includes starter `src/` structure, Supabase config, Vite config, TypeScript config, Tailwind setup, and shadcn/ui base components.

### `tests/` — Test Directories
Pre-created directories for unit, e2e, fixture, and structural tests.

## Two-Track Workflow

### Quick Track (branches)
For bug fixes, small tweaks, and single-file changes. Create a branch, fix, test, merge, delete branch.

### Full Track (worktrees)
For new features, multi-file changes, and architectural work. Create a worktree, write tests first, implement, run `/simplify` and `/pr-review-toolkit:review-pr`, merge, clean up.

## Agents

| Agent | Command | Purpose |
|-------|---------|---------|
| architect | `claude -a architect "check boundaries"` | Validates layer boundaries and Blue/Red zone separation |
| security-reviewer | `claude -a security-reviewer "review src/"` | Security audit: injection, auth, RLS, secrets, zones |
| doc-gardener | `claude -a doc-gardener "audit all docs"` | Finds broken paths, outdated commands, stale references |
| design-system-reviewer | `claude -a design-system-reviewer "review all components"` | Checks design token usage, component size, a11y |

## Skills

| Skill | Usage | Purpose |
|-------|-------|---------|
| `/improve` | `/improve "increase test coverage to 90%"` | Autonomous closed-loop optimization with mechanical metrics |
| `/simplify` | `/simplify` | Code quality review |
| `/pr-review-toolkit:review-pr` | `/pr-review-toolkit:review-pr` | Pre-merge PR review |

## Related Repositories

This harness is part of a family of Claude Code harnesses, each tailored to a different stack:

| Repo | Stack | Description |
|------|-------|-------------|
| [lovable-harness](https://github.com/srbdp/lovable-harness) (this repo) | React + Vite + Tailwind + shadcn/ui + Supabase | Opinionated harness for Lovable-style full-stack web apps |
| [bdp-harness](https://github.com/srbdp/bdp-harness) | Framework-agnostic | Base harness template — hooks, rules, agents, workflow. Fork this to create harnesses for other stacks. |

All harnesses share the same core patterns (hooks, rules, agents, worktree workflow, structural tests) but differ in stack-specific rules, scaffold code, and enforcement hooks.
