#!/usr/bin/env bash
set -euo pipefail

# Lovable Harness — Setup Validator
# Run this after copying harness files to your project.

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

PASS=0
WARN=0
FAIL=0

check_pass() { echo -e "  ${GREEN}✓${NC} $1"; ((PASS++)); }
check_warn() { echo -e "  ${YELLOW}⚠${NC} $1"; ((WARN++)); }
check_fail() { echo -e "  ${RED}✗${NC} $1"; ((FAIL++)); }

echo "Lovable Harness — Setup Validator"
echo "================================="
echo ""

# ─── Prerequisites ────────────────────────────────────────

echo "Prerequisites:"

if command -v node &> /dev/null; then
  NODE_VERSION=$(node -v | sed 's/v//')
  MAJOR=$(echo "$NODE_VERSION" | cut -d. -f1)
  if [ "$MAJOR" -ge 20 ]; then
    check_pass "Node.js $NODE_VERSION (>= 20 required)"
  else
    check_fail "Node.js $NODE_VERSION (>= 20 required)"
  fi
else
  check_fail "Node.js not found"
fi

if command -v npm &> /dev/null; then
  check_pass "npm $(npm -v)"
else
  check_fail "npm not found"
fi

if command -v supabase &> /dev/null; then
  check_pass "Supabase CLI $(supabase --version 2>/dev/null || echo 'installed')"
else
  check_warn "Supabase CLI not found (optional — needed for local dev and type generation)"
fi

echo ""

# ─── Harness Files ────────────────────────────────────────

echo "Harness files:"

for file in CLAUDE.md .claude/settings.json .claude/rules/workflow.md .claude/rules/dependencies.md .claude/rules/frontend.md .claude/rules/supabase.md .claude/rules/design-system.md layers.json components.json; do
  if [ -f "$file" ]; then
    check_pass "$file"
  else
    check_fail "$file missing"
  fi
done

echo ""

# ─── Project Files ────────────────────────────────────────

echo "Project files:"

for file in package.json tsconfig.json vite.config.ts tailwind.config.ts; do
  if [ -f "$file" ]; then
    check_pass "$file"
  else
    check_warn "$file missing (copy from scaffold/ if starting fresh)"
  fi
done

if [ -f "src/index.css" ]; then
  if grep -q "\-\-primary" src/index.css; then
    check_pass "Design tokens found in src/index.css"
  else
    check_fail "src/index.css missing design tokens (--primary, --background, etc.)"
  fi
else
  check_warn "src/index.css not found (copy from scaffold/src/)"
fi

if [ -f "src/lib/utils.ts" ]; then
  if grep -q "twMerge" src/lib/utils.ts; then
    check_pass "cn() utility found in src/lib/utils.ts"
  else
    check_warn "src/lib/utils.ts exists but may not have cn() utility"
  fi
else
  check_warn "src/lib/utils.ts not found (copy from scaffold/src/lib/)"
fi

echo ""

# ─── Environment ──────────────────────────────────────────

echo "Environment:"

if [ -f ".env" ] || [ -f ".env.local" ]; then
  check_pass ".env file present"
else
  check_warn "No .env file — copy .env.example and fill in Supabase credentials"
fi

if [ -f ".env.example" ]; then
  check_pass ".env.example template present"
else
  check_warn ".env.example missing (copy from scaffold/)"
fi

if [ -f ".gitignore" ]; then
  if grep -q ".env" .gitignore; then
    check_pass ".gitignore includes .env"
  else
    check_fail ".gitignore does NOT include .env — secrets may be committed!"
  fi
else
  check_fail ".gitignore missing"
fi

echo ""

# ─── Summary ──────────────────────────────────────────────

echo "================================="
echo -e "Results: ${GREEN}${PASS} passed${NC}, ${YELLOW}${WARN} warnings${NC}, ${RED}${FAIL} failed${NC}"

if [ "$FAIL" -gt 0 ]; then
  echo -e "${RED}Setup incomplete — fix failed checks above.${NC}"
  exit 1
elif [ "$WARN" -gt 0 ]; then
  echo -e "${YELLOW}Setup mostly complete — review warnings above.${NC}"
  exit 0
else
  echo -e "${GREEN}Setup complete — ready to build!${NC}"
  exit 0
fi
