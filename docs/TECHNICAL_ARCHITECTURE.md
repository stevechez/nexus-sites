# Technical Architecture

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React
- ESLint
- pnpm

## Directory structure

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    site-header.tsx
    site-footer.tsx
    sections/
      hero.tsx
      work.tsx
      problems.tsx
      capabilities.tsx
      process.tsx
      proof.tsx
      about.tsx
      final-cta.tsx
  lib/
    site.ts
    utils.ts
public/
  images/
docs/
```

## Component rules

Prefer section-level components for major page sections.

Keep reusable primitives separate from content.

Do not build one giant page component.

## Data

Move repeatable content into typed data structures where useful.

Avoid hardcoding duplicated copy across components.

## Forms

The initial form can be non-functional for the visual prototype, but the architecture should make server-side submission easy.

Do not expose secrets in client components.

## Future integrations

Possible future integrations:
- Resend/email
- CRM
- analytics
- scheduling
- CMS

These should be added only after the core conversion experience is polished.

## Performance

Target:
- excellent Core Web Vitals
- minimal client JavaScript
- optimized images
- server components by default
- lazy-load non-critical visual assets

Do not install animation libraries unless native CSS/React capabilities are insufficient.

## SEO

Implement:
- meaningful title
- meta description
- Open Graph metadata
- semantic headings
- canonical URL when domain is known
- sitemap/robots when production domain is known

## Analytics

Analytics should be added only with a defined event plan.

Recommended events:
- primary_cta_click
- secondary_cta_click
- project_form_start
- project_form_submit
- work_item_open
