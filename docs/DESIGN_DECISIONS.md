# Design Decisions

Non-obvious constraints and the reasoning behind them. Read this to understand WHY things are the way they are.

Update whenever you make a decision that a future developer (or agent) would find surprising.

---

### Client-side SPA, not SSR
**Decision:** Pure client-side React SPA with Vite. No server-side rendering.
**Context:** SSR adds complexity (hydration, server components, deployment constraints) with marginal benefit for app-style UIs.
**Rationale:** Lovable builds interactive applications, not content sites. Client-side rendering is simpler, faster to iterate, and Supabase handles all server needs. SEO for app pages is handled via meta tags and pre-rendering if needed.
**Alternatives considered:** Next.js (too complex for this use case), Remix (server-centric), Astro (content-focused).

### Supabase as the entire backend
**Decision:** No custom backend server. Supabase provides DB, auth, storage, realtime, and Edge Functions.
**Context:** Building and maintaining a custom API server is significant overhead for most web apps.
**Rationale:** Supabase bundles everything needed in one SDK. RLS replaces API-level authorization. Edge Functions handle the rare cases where server-side logic is required. This eliminates an entire deployment target and reduces infrastructure complexity.
**Alternatives considered:** Express/Fastify API, Firebase, raw PostgreSQL + custom auth.

### Design tokens, not hardcoded colors
**Decision:** All colors defined as HSL custom properties in index.css. Components use `hsl(var(--token))`, never hex/rgb literals.
**Context:** Hardcoded colors create inconsistency, make theming impossible, and violate design system principles.
**Rationale:** Semantic tokens (--primary, --destructive, etc.) enable: (1) consistent theming, (2) dark mode via .dark class, (3) easy brand customization, (4) accessibility auditing. Enforced by PostToolUse warning hook and structural test.
**Alternatives considered:** CSS-in-JS theme objects (runtime overhead), Tailwind theme extension only (no dark mode toggle), Sass variables (unnecessary build step).

### RLS-first security model
**Decision:** Row Level Security policies are the primary authorization mechanism, not application-level checks.
**Context:** Client-side apps can't be trusted for authorization — any client-side check can be bypassed.
**Rationale:** RLS policies execute in PostgreSQL, before data leaves the database. The anon key + RLS model means even if client code is compromised, unauthorized data access is impossible. Application-level checks are supplementary UX (hiding buttons), not security.
**Alternatives considered:** API middleware auth (requires custom backend), client-side checks only (insecure), JWT claims in Edge Functions (limited to Edge Function routes).

### shadcn/ui over pre-built component libraries
**Decision:** Use shadcn/ui (copy-paste components) instead of monolithic UI libraries.
**Context:** Pre-built libraries (MUI, Chakra) have opinionated styling that fights Tailwind.
**Rationale:** shadcn/ui components are: (1) copied into the project (full ownership), (2) built on Radix primitives (accessible), (3) styled with Tailwind (consistent with the stack), (4) customizable without fighting library internals. The tradeoff is manual updates, but the components rarely need updating.
**Alternatives considered:** Material UI (heavy, hard to customize), Chakra UI (different styling paradigm), Headless UI (less components available).

### Service layer pattern (not direct Supabase calls)
**Decision:** Components never call Supabase directly. The flow is: Components → Hooks → Services → Supabase client.
**Context:** Scattering Supabase queries across components makes refactoring hard and testing harder.
**Rationale:** Services centralize data access logic, making it testable and replaceable. Hooks wrap services with @tanstack/react-query for caching, loading states, and error handling. Components stay pure UI. This separation also enforces the layer boundaries in layers.json.
**Alternatives considered:** Direct Supabase calls in components (simple but unmaintainable), Redux-style global store (unnecessary complexity).

### Fixed dependency list
**Decision:** Approved package list enforced by hook + rule. New packages require explicit user approval.
**Context:** AI agents tend to install packages freely, leading to dependency bloat and conflicting libraries.
**Rationale:** A fixed stack means every developer (and agent) knows exactly what tools are available. No surprise dependencies, no conflicting state managers, no alternative CSS solutions. The approved list covers 95% of use cases.
**Alternatives considered:** No restrictions (leads to bloat), package.json lockfile only (doesn't prevent installation).
