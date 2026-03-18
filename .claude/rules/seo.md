---
paths:
  - "src/pages/**"
  - "src/components/**"
  - "index.html"
---
# SEO & Semantic HTML

## Heading Hierarchy
- One `<h1>` per page (in the page component, not in shared layouts)
- Headings follow logical order: h1 → h2 → h3, never skip levels
- Use headings for content structure, not for styling (use Tailwind for size)

## Semantic Elements
- `<header>` for page/section headers
- `<nav>` for navigation blocks
- `<main>` for primary content (one per page)
- `<section>` for thematic groupings (with heading)
- `<article>` for self-contained content
- `<footer>` for page/section footers
- `<aside>` for tangentially related content

## Meta Tags
- Set `<title>` and `<meta name="description">` per page (use react-helmet-async or document.title)
- Include Open Graph tags for shareable pages
- Use canonical URLs to prevent duplicate content
