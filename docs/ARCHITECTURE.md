# Architecture

A 2.5-tier client-side SPA architecture: browser (Blue Zone) + Supabase Edge Functions (Red Zone) + managed Supabase services.

## System Overview

The application is a React single-page application that communicates directly with Supabase for data, auth, and storage. Edge Functions handle server-side logic that requires elevated privileges or third-party API integration. There is no custom backend server — Supabase IS the backend.

## The 2.5-Tier Model

### Blue Zone — Browser (`src/`)
Everything that runs in the user's browser. Uses the Supabase **publishable** (anon) key. Security depends entirely on Row Level Security (RLS) policies.

| Layer | Directory | Responsibility |
|-------|-----------|---------------|
| Pages | `src/pages/` | Route-level components, page layout |
| Components | `src/components/` | Reusable UI components |
| Hooks | `src/hooks/` | Custom hooks wrapping services with @tanstack/react-query |
| Services | `src/services/` | Business logic, Supabase query wrappers |
| Integrations | `src/integrations/` | External client initialization (Supabase, etc.) |
| Lib | `src/lib/` | Shared utilities (cn(), formatters, validators) |

### Red Zone — Edge Functions (`supabase/functions/`)
Server-side TypeScript functions deployed to Supabase. CAN use the **service role** key (bypasses RLS). Used for:
- Webhook handlers (Stripe, third-party APIs)
- Scheduled/cron jobs
- Admin operations requiring elevated privileges
- Third-party API calls with server-side secrets

### Managed Tier — Supabase (not in codebase)
- **Database**: PostgreSQL with RLS
- **Auth**: Email, OAuth, magic links
- **Storage**: File uploads with policies
- **Realtime**: WebSocket subscriptions

## Data Flow

```
User Action
  → Page Component
    → Custom Hook (useQuery/useMutation)
      → Service Function
        → Supabase Client (anon key + RLS)
          → PostgreSQL (filtered by RLS policy)

Edge Function (webhook/cron)
  → Supabase Admin Client (service role key)
    → PostgreSQL (bypasses RLS)
```

## Layer Boundaries

Dependency rules enforced by `layers.json` + `tests/structural/layers.test.ts`:

- **UI** (pages, components) → hooks, lib — NEVER directly to services or integrations
- **Hooks** → services, lib
- **Services** → integrations, lib
- **Integrations** → lib only
- **Lib** → no project imports (only external packages)

Run the architect agent to validate:
```
claude -a architect "check boundaries"
claude -a architect "check security zones"
```

## Security Zones

| Zone | Key Used | RLS | Can Access Secrets |
|------|----------|-----|--------------------|
| Blue (src/) | Anon (publishable) | Enforced | No |
| Red (supabase/functions/) | Service role | Bypassed | Yes |

**Critical rule**: The service role key MUST NEVER appear in Blue Zone code. The structural test `lovable-conventions.test.ts` enforces this.
