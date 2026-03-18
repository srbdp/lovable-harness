# shadcn/ui Conventions Reference

## Adding Components

shadcn/ui components are NOT installed as packages. They are copied into your project:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add dialog
```

Components are placed in `src/components/ui/` as configured in `components.json`.

## Configuration (components.json)

The `components.json` at the project root configures shadcn/ui CLI:
- `style`: "default" (clean) or "new-york" (more opinionated)
- `tailwind.config`: path to tailwind config
- `tailwind.css`: path to global CSS with tokens
- `aliases.components`: import path for components (e.g., `@/components`)
- `aliases.utils`: import path for cn() utility (e.g., `@/lib/utils`)

## Usage Patterns

### Basic component usage
```tsx
import { Button } from "@/components/ui/button";

<Button variant="default" size="lg">Click me</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline" size="sm">Cancel</Button>
<Button variant="ghost" size="icon"><TrashIcon /></Button>
```

### Composition
```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>
```

### With cn() for conditional styles
```tsx
import { cn } from "@/lib/utils";

<div className={cn(
  "rounded-lg border p-4",
  isActive && "border-primary bg-primary/10",
  isDisabled && "opacity-50 cursor-not-allowed"
)}>
```

## Customization

### Modifying components
Since components live in your project, modify them directly in `src/components/ui/`. Common customizations:
- Adjust default variants in the component's `cva()` definition
- Add new variants for project-specific needs
- Extend with additional props

### Adding new variants
```tsx
// In src/components/ui/button.tsx
const buttonVariants = cva("...", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground",
      destructive: "bg-destructive text-destructive-foreground",
      // Add custom variant:
      success: "bg-green-600 text-white hover:bg-green-700",
    },
  },
});
```

### Design tokens
All shadcn/ui components use CSS custom properties defined in `src/index.css`. To change the look, modify the tokens — not the components.

## Available Components

Common components (add as needed):
- Layout: `card`, `separator`, `sheet`, `dialog`, `drawer` (vaul)
- Forms: `button`, `input`, `textarea`, `select`, `checkbox`, `radio-group`, `switch`, `form`
- Data: `table`, `badge`, `avatar`, `tooltip`
- Feedback: `alert`, `toast` (sonner), `progress`, `skeleton`
- Navigation: `tabs`, `dropdown-menu`, `command` (cmdk), `breadcrumb`
