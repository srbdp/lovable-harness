---
paths:
  - "src/**"
  - "supabase/**"
---
# Code Change Workflow

Two-track system based on change complexity.

## Quick Track (branches) — bug fixes, small tweaks, single-file changes
1. Create branch: `git checkout -b fix/<name>`
2. Make the change
3. Run tests: `npm run test`
4. Commit with descriptive message
5. Merge to main: `git checkout main && git merge fix/<name>`
6. Delete branch: `git branch -d fix/<name>`

## Full Track (worktrees) — new features, multi-file changes, architectural work
1. `git worktree prune`
2. `git worktree add .claude/worktrees/<name> -b <name>`
3. Work in worktree — write failing tests first, then implement
4. Run `/simplify` for code quality review
5. Run `/pr-review-toolkit:review-pr` for pre-merge review
6. Merge to main: `cd` back to main, `git merge <name>`
7. Clean up: `git worktree remove .claude/worktrees/<name>`

For larger tasks, use agent teams — each builder gets its own worktree.

When something goes wrong and you engineer a fix, log it in `docs/LEARNINGS.md`.
