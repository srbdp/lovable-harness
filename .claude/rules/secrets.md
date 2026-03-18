---
paths:
  - "src/**"
  - "supabase/**"
  - ".env*"
---
# Secrets Management

## General
- Never hardcode secrets, API keys, or credentials in source code
- Use `.env` for local secrets and `.env.example` (with placeholder values) as a template
- Never log secrets or include them in error messages
- Verify `.gitignore` includes `.env*` before committing

## Supabase-Specific
- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are PUBLISHABLE — safe in client code (prefixed with VITE_)
- `SUPABASE_SERVICE_ROLE_KEY` is SECRET — NEVER expose in client code, only in Edge Functions
- The anon key relies on RLS for security — always ensure RLS policies exist on every table
- Store production secrets in Supabase dashboard or environment variables, never in the repo
