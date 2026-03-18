---
paths:
  - "package.json"
---
# Dependency Management — STRICT

This project uses a FIXED tech stack. Do not add dependencies without explicit user approval.

## Approved Dependencies (Production)
| Package | Purpose |
|---------|---------|
| react, react-dom | UI framework |
| react-router-dom | Client routing |
| @supabase/supabase-js | Backend client |
| @tanstack/react-query | Server state management |
| tailwindcss | Utility CSS |
| @radix-ui/* | Headless UI primitives (via shadcn/ui) |
| class-variance-authority | Component variants |
| clsx, tailwind-merge | Class name utilities |
| lucide-react | Icons |
| date-fns | Date formatting |
| zod | Schema validation |
| sonner | Toast notifications |
| recharts | Charts/data visualization |
| cmdk | Command palette |
| vaul | Drawer component |
| embla-carousel-react | Carousel |
| input-otp | OTP input |
| react-day-picker | Date picker |
| react-hook-form, @hookform/resolvers | Form handling |
| next-themes | Theme switching |

## Approved Dependencies (Dev)
| Package | Purpose |
|---------|---------|
| typescript | Type system |
| vite, @vitejs/plugin-react-swc | Build tool |
| vitest, @testing-library/react, @testing-library/jest-dom | Testing |
| prettier | Formatting |
| eslint, eslint-plugin-react-hooks | Linting |
| autoprefixer, postcss | CSS processing |

## Rules
- Check if an approved package already solves the need before requesting a new one
- Prefer built-in browser APIs over new packages
- NEVER install state management libraries (Redux, Zustand, MobX) — use React context + @tanstack/react-query
- NEVER install CSS frameworks beyond Tailwind (no Bootstrap, Chakra, MUI)
- NEVER install SSR frameworks (Next.js, Remix) — this is a client-side SPA
