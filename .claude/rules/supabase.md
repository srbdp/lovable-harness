---
paths:
  - "src/integrations/**"
  - "src/services/**"
  - "supabase/**"
---
# Supabase Conventions

## Client Usage
- Single Supabase client instance in `src/integrations/supabase/client.ts`
- Import from there, never create additional clients
- Use the generated types from `src/integrations/supabase/types.ts`

## Row Level Security (RLS)
- EVERY table MUST have RLS enabled — no exceptions
- Write RLS policies, not application-level permission checks
- Common patterns:
  - `auth.uid() = user_id` for user-owned rows
  - `auth.jwt() ->> 'role' = 'admin'` for admin access
  - Always test policies: try accessing as wrong user

## Service Layer
- Create services in `src/services/` for each domain (e.g., `userService.ts`, `projectService.ts`)
- Services wrap Supabase queries with proper typing and error handling
- Hooks in `src/hooks/` wrap services with @tanstack/react-query

## Edge Functions (Red Zone)
- Place in `supabase/functions/<function-name>/index.ts`
- Edge Functions CAN use `SUPABASE_SERVICE_ROLE_KEY` (bypasses RLS)
- Use for: webhooks, scheduled jobs, admin operations, third-party API calls
- NEVER import Edge Function code from `src/` or vice versa

## Auth
- Use Supabase Auth for all authentication
- Handle auth state with `supabase.auth.onAuthStateChange()`
- Protect routes with auth guards, not manual checks
- Use `supabase.auth.getUser()` (server-validated) over `getSession()` (client-only) for security-critical operations

## Migrations
- All schema changes via SQL migrations in `supabase/migrations/`
- Never modify the database schema directly through the dashboard in production
- Include RLS policies in migration files
