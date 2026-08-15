# Claude Code Instructions — Premium Agency Site

## Mission

Build a production-quality, conversion-focused premium digital/AI studio website.

The quality bar is **top 1% agency work**, not "good enough template work."

## Non-negotiables

- Use Next.js App Router.
- Use TypeScript.
- Use Tailwind CSS.
- Prefer shadcn/ui conventions for primitives where useful.
- Keep components composable and understandable.
- Maintain excellent accessibility.
- Mobile-first responsive behavior.
- No horizontal overflow.
- No fake social proof.
- No fabricated metrics.
- No unnecessary dependencies.
- No visual gimmicks that hurt performance.
- No giant generic service grids.
- No dark-mode-only assumption unless the design brief calls for it.
- Keep the design system consistent.
- Preserve semantic HTML.
- Respect prefers-reduced-motion.

## Before coding

Read all documents in `docs/` in this order:

1. PRODUCT_BRIEF.md
2. DESIGN_SYSTEM.md
3. INFORMATION_ARCHITECTURE.md
4. CONVERSION_STRATEGY.md
5. TECHNICAL_ARCHITECTURE.md
6. IMPLEMENTATION_PLAN.md
7. QA_CHECKLIST.md

Then inspect the existing repository before changing files.

## Quality standard

Every section should answer one of these questions:

- What is this?
- Why should I care?
- Why should I believe you?
- What should I do next?

If a section does not help answer one of those questions, challenge whether it belongs.

## Design discipline

Use restraint.

Avoid:
- excessive rounded cards
- gradients everywhere
- floating blobs
- meaningless statistics
- stock-photo clichés
- animated counters with no purpose
- endless badges
- fake logos
- huge paragraphs
- decorative UI that competes with the CTA

Favor:
- typography
- composition
- whitespace
- strong grid
- subtle borders
- editorial hierarchy
- asymmetric but intentional layouts
- high-quality interaction states
- real product visuals

## Motion

Motion must communicate hierarchy or feedback.

Use:
- subtle section reveal
- button hover/press
- navigation transition on scroll
- image/card hover
- intentional page transitions where justified

Respect `prefers-reduced-motion`.

## Conversion

Primary CTA: `Start a Project`

Secondary CTA: `See Our Work`

Do not create competing primary CTAs.

The contact form must be low friction.

## Copy

Copy must be:
- specific
- concise
- confident
- benefit-driven
- human
- credible

Headlines should generally stay under 8 words.

Never use empty agency language such as:
"innovative solutions", "digital transformation", "cutting-edge", "next-generation", unless the surrounding copy gives it concrete meaning.

## Truthfulness

Never invent:
- testimonials
- client logos
- client names
- results
- revenue
- awards
- years in business
- customer counts

Use placeholders clearly marked as placeholders if content is required for layout.

## Before declaring complete

Run:
- `pnpm lint`
- `pnpm build`

Fix all errors.

Then manually inspect desktop and mobile layouts.

Do not stop after the first successful build. Perform the QA pass in `docs/QA_CHECKLIST.md`.
