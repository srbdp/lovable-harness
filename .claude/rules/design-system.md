---
paths:
  - "src/**/*.tsx"
  - "src/**/*.css"
---
# Design System

## Design Tokens
- All colors defined as HSL custom properties in `src/index.css`
- NEVER use hardcoded colors (#hex, rgb(), named colors) in components
- Use semantic tokens: `--primary`, `--secondary`, `--destructive`, `--muted`, `--accent`, `--background`, `--foreground`
- Token format: `hsl(var(--token-name))` in Tailwind classes, `var(--token-name)` in CSS

## Typography
- Use Tailwind typography scale: `text-sm`, `text-base`, `text-lg`, `text-xl`, etc.
- Headings follow hierarchy: one `<h1>` per page, `<h2>` for sections, `<h3>` for subsections
- Never skip heading levels (no h1 → h3)

## Spacing
- Use Tailwind spacing scale consistently: `p-4`, `gap-6`, `mt-8`
- Prefer `gap` over margins for flex/grid layouts
- Use consistent section padding: `px-4 md:px-6 lg:px-8`

## Component Sizing
- Buttons: use shadcn size variants (sm, default, lg, icon)
- Inputs: consistent height with shadcn defaults
- Cards: consistent padding with shadcn defaults

## Dark Mode
- Support both light and dark via `next-themes` or `.dark` class
- Tokens in `index.css` define both `:root` (light) and `.dark` values
- Test both themes — never hardcode light-only or dark-only styles
