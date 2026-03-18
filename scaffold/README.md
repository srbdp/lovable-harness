# Scaffold — Starter Code

This directory contains ready-to-copy boilerplate for a new Lovable-stack project.

## Usage

### Option A: Fresh Project
Copy the entire scaffold directory contents to your project root:
```bash
cp -r scaffold/* .
cp scaffold/.env.example .
npm install
npm run dev
```

### Option B: Existing Project
Cherry-pick what you need:
- `src/index.css` — design tokens (required for shadcn/ui)
- `src/lib/utils.ts` — cn() utility (required for shadcn/ui)
- `src/integrations/supabase/` — Supabase client setup
- Config files — vite.config.ts, tailwind.config.ts, etc.

## What's Included

| File | Purpose |
|------|---------|
| `package.json` | Fixed dependencies for the Lovable stack |
| `vite.config.ts` | Vite build config with React SWC plugin and path aliases |
| `tailwind.config.ts` | Tailwind with shadcn/ui theme extension |
| `tsconfig*.json` | TypeScript config for app and node contexts |
| `postcss.config.js` | PostCSS with Tailwind and autoprefixer |
| `src/index.css` | Design tokens (HSL custom properties, light + dark) |
| `src/lib/utils.ts` | cn() class name utility |
| `src/App.tsx` | React Router setup with route definitions |
| `src/main.tsx` | Application entry point |
| `src/integrations/supabase/` | Supabase client and type definitions |

## After Copying

1. Update `.env` with your Supabase project URL and anon key
2. Add shadcn/ui components as needed: `npx shadcn-ui@latest add button`
3. Run `bash init.sh` from the harness root to validate setup
