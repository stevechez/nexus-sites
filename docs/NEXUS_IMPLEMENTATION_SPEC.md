# NEXUS — Implementation Specification

**Document:** `docs/NEXUS_IMPLEMENTATION_SPEC.md`
**Status:** Authoritative implementation specification
**Audience:** Claude Code / coding agents / human implementers
**Project:** NEXUS Premium Agency Website
**Last Updated:** 2026-08-17

---

## 1. Purpose

This document translates the NEXUS brand, visual direction, page blueprint, conversion strategy, and design system into an implementation-level specification.

The purpose is to remove ambiguity from implementation.

The coding agent should not have to infer:

- what to build
- what components are required
- how the page should behave
- how responsive behavior should work
- how typography should be implemented
- how motion should be used
- how the visual hierarchy should work
- which patterns are reusable
- which implementation decisions are intentional
- what constitutes an acceptable final result

This document is subordinate to the following documents when conflicts occur:

1. `NEXUS_BRAND_AND_VOICE.md`
2. `NEXUS_PAGE_BLUEPRINT.md`
3. `NEXUS_VISUAL_DIRECTION.md`
4. `DESIGN_SYSTEM.md`
5. `CONVERSION_STRATEGY.md`

Those documents define **why** and **what**.

This document defines **how**.

---

# 2. Core Implementation Principle

NEXUS is not a collection of UI sections.

It is a deliberately art-directed premium agency experience.

The implementation must therefore optimize for:

1. visual authority
2. clarity
3. hierarchy
4. perceived sophistication
5. conversion
6. performance
7. accessibility
8. responsive integrity
9. maintainability

Do not optimize for:

- maximum component abstraction
- maximum animation
- maximum feature count
- generic SaaS patterns
- template-like section layouts
- visual novelty for its own sake

The finished site should feel **designed**, not assembled.

---

# 3. Technology Baseline

Use the existing project stack.

## Required

- Next.js
- App Router
- TypeScript
- Tailwind CSS
- shadcn/ui where appropriate
- Lucide icons where icons are required
- PNPM
- ESLint
- Prettier if already configured

## Architecture preference

Prefer:

```text
Server Components
        ↓
Static / content-driven UI
        ↓
Client Components only where interaction requires them
```

Do not convert entire pages into Client Components merely because one child component requires browser interaction.

---

# 4. Project Structure

The implementation should follow a structure similar to:

```text
app/
├── layout.tsx
├── page.tsx
├── globals.css
├── favicon.ico
└── ...

components/
├── nexus/
│   ├── navigation/
│   ├── hero/
│   ├── sections/
│   ├── proof/
│   ├── cta/
│   ├── footer/
│   └── shared/
├── ui/
└── ...

lib/
├── content/
├── utils.ts
└── ...

public/
├── images/
├── logos/
└── ...

docs/
├── CONTENT_GUIDE.md
├── CONVERSION_STRATEGY.md
├── DESIGN_SYSTEM.md
├── NEXUS_BRAND_AND_VOICE.md
├── NEXUS_PAGE_BLUEPRINT.md
├── NEXUS_VISUAL_DIRECTION.md
└── NEXUS_IMPLEMENTATION_SPEC.md
```

The exact existing repository structure takes precedence where it already provides an established convention.

Do not restructure the repository unnecessarily.

---

# 5. Component Architecture

Components should represent meaningful design concepts rather than arbitrary DOM fragments.

Good:

```tsx
<NexusHeader />
<Hero />
<CapabilityGrid />
<ProofSection />
<ProcessSection />
<FinalCTA />
<NexusFooter />
```

Avoid:

```tsx
<Section1 />
<Section2 />
<Section3 />
<GenericCard />
<GenericBox />
<Wrapper />
```

unless the abstraction genuinely improves reuse.

## Component rule

Create a component when at least one of the following is true:

- it is reused
- it has meaningful internal behavior
- it represents a recognizable design pattern
- it substantially improves page readability
- it will likely evolve independently

Do not create dozens of one-use components merely to make `page.tsx` smaller.

---

# 6. Page Composition

The homepage should read structurally as:

```tsx
<PageShell>
	<Header />
	<main>
		<Hero />
		<TrustSignal />
		<Capabilities />
		<SelectedWork />
		<Process />
		<Proof />
		<FinalCTA />
	</main>
	<Footer />
</PageShell>
```

The precise sections must follow `NEXUS_PAGE_BLUEPRINT.md`.

Do not add sections simply because a conventional agency website would normally have them.

Every section must earn its place.

---

# 7. Layout System

Use a consistent global content container.

Recommended conceptual structure:

```css
.container {
	width: min(100% - 2rem, var(--content-max));
	margin-inline: auto;
}
```

Desktop layouts should generally use a generous maximum width.

Avoid excessively constrained layouts that make the site feel like a blog or SaaS dashboard.

## Horizontal rhythm

Use a deliberate spacing scale.

Large section transitions should feel substantial.

Do not allow every section to use identical vertical padding.

A premium editorial site benefits from rhythm:

```text
tight
medium
large
very large
large
medium
tight
```

rather than:

```text
py-24
py-24
py-24
py-24
py-24
```

---

# 8. Grid System

Use CSS Grid for major compositions.

Prefer explicit relationships:

```css
grid-template-columns:
	minmax(0, 1.2fr)
	minmax(0, 0.8fr);
```

over arbitrary equal columns when the content hierarchy requires asymmetry.

Use asymmetric grids intentionally.

Examples:

- large statement + smaller supporting content
- dominant project + secondary project
- headline column + proof column
- oversized visual + compact copy

Avoid the ubiquitous:

```text
3 equal cards
3 equal cards
3 equal cards
```

unless the content genuinely requires equal weighting.

---

# 9. Responsive Strategy

Responsive behavior is not an afterthought.

Design for three primary states:

### Mobile

Approximately:

```text
320px–767px
```

### Tablet

Approximately:

```text
768px–1023px
```

### Desktop

Approximately:

```text
1024px+
```

Large desktop widths should not simply continue scaling indefinitely.

Use max-widths to preserve composition.

---

# 10. Mobile Rules

On mobile:

- preserve hierarchy
- preserve whitespace
- preserve visual drama
- simplify rather than merely shrink
- stack complex compositions intentionally
- maintain readable line lengths
- maintain generous tap targets
- prevent horizontal overflow

Do not simply turn every desktop grid into a stack without reconsidering the order.

The mobile sequence should follow the conversion hierarchy.

## Mobile navigation

The navigation should become a compact menu.

Do not create a visually heavy mobile drawer unless the content requires it.

The primary CTA must remain obvious.

---

# 11. Typography Implementation

Typography is one of the primary visual systems.

Use the fonts defined by `NEXUS_VISUAL_DIRECTION.md`.

Current direction:

- **Space Grotesk** — display/headlines
- **Inter** — body/interface copy
- **JetBrains Mono** — technical metadata / labels

Load fonts through the recommended Next.js font mechanism where possible.

Avoid external runtime font dependencies when local Next.js font loading can provide the same result.

---

# 12. Type Hierarchy

Establish explicit semantic levels.

Example:

```text
Display
H1
H2
H3
Eyebrow
Body Large
Body
Body Small
Mono Label
Caption
```

Do not rely on arbitrary one-off font sizes throughout the page.

## Headlines

Headlines should be:

- large
- confident
- tightly tracked
- strongly weighted
- visually dominant

Do not overuse uppercase.

Do not make every heading enormous.

Scale typography using responsive CSS rather than hardcoded desktop values only.

Example:

```css
font-size: clamp(3rem, 7vw, 7rem);
```

Use judgment rather than blindly applying the same clamp everywhere.

---

# 13. Text Width

Large editorial headlines should have deliberate maximum widths.

For example:

```css
max-width: 12ch;
```

or:

```css
max-width: 14ch;
```

depending on the actual copy.

Body text should generally be limited to approximately:

```text
45–70 characters per line
```

Avoid giant paragraphs spanning the entire viewport.

---

# 14. Color Architecture

The visual direction establishes a dark-first technical-editorial aesthetic.

The implementation should use semantic design tokens rather than scattering raw colors throughout components.

Example conceptual tokens:

```css
--background
--foreground
--surface
--surface-elevated
--muted
--border
--accent
--accent-foreground
```

The precise values should come from `DESIGN_SYSTEM.md` and `NEXUS_VISUAL_DIRECTION.md`.

Do not invent a new palette during implementation.

---

# 15. Amber Accent

Amber is an accent, not a fill-everything color.

Use it strategically for:

- primary CTA emphasis
- active states
- small rules
- indicators
- selected states
- key visual details
- occasional highlights

Do not:

- make every button amber
- make every icon amber
- create amber backgrounds everywhere
- use amber as decorative noise

The restraint is part of the premium aesthetic.

---

# 16. Borders

Borders should be subtle.

Use borders to establish:

- structure
- grouping
- separation
- interaction boundaries

Do not create card grids where every element has a thick visible border.

Prefer:

```text
subtle border
+
spacing
+
contrast
```

over:

```text
border
+
shadow
+
gradient
+
glow
+
rounded card
```

---

# 17. Radius

Avoid excessive rounded-card styling.

NEXUS should not visually resemble a generic AI SaaS dashboard.

Use modest radius values where appropriate.

Some elements may intentionally use sharper corners to reinforce the editorial / technical character.

---

# 18. Shadows and Depth

Depth should be subtle.

Avoid:

- giant drop shadows
- excessive glassmorphism
- glowing cards
- neon halos
- floating SaaS tiles

Depth should primarily come from:

1. contrast
2. spacing
3. typography
4. layering
5. restrained borders
6. occasional shadow

---

# 19. Hero Implementation

The hero is the most important visual composition on the site.

It must immediately communicate:

1. what NEXUS does
2. who it is for
3. why it is different
4. what action the visitor should take

The first viewport must work without requiring scrolling.

## Hero hierarchy

The implementation should establish:

```text
eyebrow / signal
↓
primary headline
↓
supporting statement
↓
primary CTA
↓
secondary action / trust signal
```

Do not allow decorative elements to compete with the headline.

---

# 20. Hero Visual

The hero visual should reinforce the NEXUS positioning.

It should feel:

- intelligent
- engineered
- premium
- editorial
- contemporary
- restrained

Avoid generic:

- robot imagery
- floating AI brains
- stock business people
- purple AI gradients
- meaningless dashboard screenshots

The visual should communicate the underlying idea rather than simply decorate the page.

---

# 21. Navigation

Navigation should be minimal.

Recommended conceptual hierarchy:

```text
NEXUS
[primary navigation]
[primary CTA]
```

Keep the number of navigation choices low.

The header should establish confidence without consuming excessive vertical space.

## Sticky behavior

If sticky navigation is used:

- keep it compact
- use subtle background treatment
- avoid dramatic animations
- maintain accessibility
- avoid obscuring anchor targets

---

# 22. CTA System

There should be one clearly dominant conversion action.

Use a consistent CTA hierarchy:

### Primary

Highest visual emphasis.

### Secondary

Lower emphasis but still obvious.

### Tertiary

Text link / quiet navigation.

Do not give five actions equal visual weight.

---

# 23. Buttons

Buttons should feel substantial but not oversized.

Include:

- clear label
- appropriate contrast
- hover state
- focus state
- active state
- disabled state where applicable

Use Lucide icons only where they improve comprehension.

Do not place decorative arrows on every button simply because modern agency sites do.

---

# 24. Section Design

Every section should have a clear purpose.

A section should answer one question.

Examples:

```text
Hero
→ Why should I care?

Capabilities
→ What can NEXUS actually do?

Proof
→ Can I trust them?

Process
→ How does this work?

Work
→ What does the output look like?

CTA
→ What should I do next?
```

If a section cannot answer a clear question, reconsider it.

---

# 25. Section Introductions

Use a consistent editorial pattern where appropriate:

```text
MONO LABEL
Large section statement
Short supporting explanation
```

The mono label should feel like metadata rather than a decorative heading.

Example:

```text
01 / CAPABILITY
Systems designed to move faster.
```

Do not overuse numbering if it becomes artificial.

---

# 26. Cards

Cards should be used selectively.

A card should represent an actual conceptual unit.

Good uses:

- capability
- case study
- testimonial
- service
- process step

Bad uses:

- wrapping every paragraph
- creating artificial boundaries
- turning the entire page into a collection of floating boxes

Prefer open compositions where possible.

---

# 27. Case Studies / Selected Work

If work is presented, visual hierarchy should be intentionally uneven.

One featured project can dominate.

Supporting projects can be smaller.

Example:

```text
┌───────────────────────────────┐
│                               │
│         FEATURED WORK         │
│                               │
└───────────────────────────────┘

┌───────────────┐ ┌───────────────┐
│ Project       │ │ Project       │
└───────────────┘ └───────────────┘
```

Do not force every project into identical cards.

---

# 28. Proof

Proof should feel credible rather than promotional.

Prioritize:

- measurable outcomes
- recognizable client context
- concise testimonials
- concrete results
- process credibility
- specificity

Avoid fabricated metrics.

If actual client proof does not exist, use clearly labeled illustrative/demo content rather than implying it is real.

---

# 29. Social Proof Rules

Never invent:

- client logos
- testimonials
- revenue numbers
- conversion percentages
- awards
- years of experience
- partnerships
- recognizable brands

Placeholder content must be obviously temporary.

---

# 30. Motion Philosophy

Motion should create:

- orientation
- continuity
- emphasis
- perceived quality

It should not create:

- distraction
- novelty for novelty's sake
- nausea
- unnecessary delay

The default assumption should be **subtle motion**.

---

# 31. Motion Hierarchy

Use approximately three levels:

### Level 1 — Micro

- hover transitions
- button states
- opacity changes
- small transforms

### Level 2 — Section

- reveal on scroll
- staggered content entrance
- image movement

### Level 3 — Hero / Signature

One or two distinctive moments that establish the visual identity.

Do not animate every element independently.

---

# 32. Animation Timing

Use short, intentional transitions.

Typical ranges:

```text
micro:      150–250ms
component:  300–500ms
large:      500–900ms
```

Use easing curves that feel smooth rather than springy unless a specific interaction calls for spring physics.

Avoid slow animations that make the site feel sluggish.

---

# 33. Reduced Motion

Respect:

```css
@media (prefers-reduced-motion: reduce);
```

When reduced motion is enabled:

- remove large transforms
- remove parallax
- reduce stagger
- minimize animated background effects
- preserve content visibility

The site must remain fully usable.

---

# 34. Scroll Behavior

Avoid excessive scroll-triggered effects.

The visitor should never have to wait for content to reveal before understanding the page.

Important copy should exist in the document immediately.

Animation enhances visibility; it must not gate visibility.

---

# 35. Image Strategy

Images should be optimized through Next.js image tooling where applicable.

Use:

```tsx
<Image />
```

rather than unmanaged `<img>` elements when practical.

Specify:

- dimensions
- responsive behavior
- meaningful alt text

Decorative images should use appropriate empty alt text.

---

# 36. Image Art Direction

Images should follow the visual direction.

Prefer:

- architectural
- abstract
- technical
- editorial
- tactile
- cinematic
- high-contrast

Avoid:

- generic stock photography
- obvious AI-generated clichés
- cheesy corporate imagery
- visual clutter

Every image should have a reason to exist.

---

# 37. Background Treatments

Background effects should remain restrained.

Possible techniques:

- subtle gradients
- noise texture
- grid lines
- fine technical rules
- radial light
- masked imagery

Use them sparingly.

The page must remain visually strong if all decorative effects are removed.

That is an important quality test.

---

# 38. Decorative Grid / Technical Motifs

Technical motifs can reinforce the NEXUS identity.

Examples:

```text
┼
+
—
01
02
03
X/Y coordinates
fine grid
measurement marks
```

These should function as visual punctuation.

They should not make the site look like a developer portfolio.

---

# 39. Accessibility

Accessibility is required.

Implement:

- semantic HTML
- logical heading hierarchy
- keyboard navigation
- visible focus states
- sufficient color contrast
- meaningful button labels
- accessible navigation
- alt text
- reduced motion support

Do not use visual styling to communicate information that is unavailable semantically.

---

# 40. Keyboard Navigation

Every interactive element must be reachable using the keyboard.

Focus states must remain visible against the dark background.

Never remove outlines without replacing them with an equally clear focus treatment.

---

# 41. Performance

Performance is part of the design.

Avoid:

- unnecessary client-side JavaScript
- huge image payloads
- autoplay video unless essential
- excessive animation libraries
- unnecessary dependencies
- large third-party embeds

Prefer:

```text
CSS
→ lightweight JS
→ framework functionality
→ third-party library
```

in that order when each can accomplish the requirement.

---

# 42. Dependency Discipline

Do not add a dependency merely because it makes a simple animation or interaction easier.

Before adding a package ask:

1. Can CSS solve this?
2. Can native browser APIs solve this?
3. Can an existing dependency solve this?
4. Is the resulting experience materially better?

If not, do not add it.

---

# 43. Client Components

Use `"use client"` only when necessary.

Typical candidates:

- mobile navigation state
- interactive cursor effects
- animated interactive components
- form interactions
- carousels
- browser APIs

Do not make:

```tsx
app / page.tsx;
```

a Client Component simply because a nested component is interactive.

---

# 44. Forms

If the page includes a lead/contact form:

Required:

- clear labels
- validation
- useful error messages
- success state
- keyboard support
- loading state
- spam mitigation where appropriate

Do not build a fake form that appears to submit successfully without a real destination.

If backend submission is intentionally deferred, make that limitation explicit during development.

---

# 45. SEO

Implement foundational metadata.

At minimum:

- title
- description
- Open Graph metadata
- Twitter/X metadata where applicable
- favicon
- canonical URL when the production domain is known

Use semantic content rather than keyword stuffing.

The page should be understandable to search engines without relying on visual effects.

---

# 46. Structured Data

If the business identity is sufficiently defined, consider appropriate structured data such as:

```text
Organization
LocalBusiness
ProfessionalService
WebSite
```

Only use schemas that accurately describe the actual business.

Never invent business attributes to improve SEO.

---

# 47. Metadata Architecture

Keep metadata close to the route where practical.

Example:

```tsx
export const metadata: Metadata = {
	title: '...',
	description: '...',
};
```

If the site grows into multiple routes, establish shared metadata defaults in the root layout and route-specific overrides where needed.

---

# 48. Content Architecture

Do not hardcode large repeated content structures directly into JSX when data-driven rendering improves maintainability.

For example:

```ts
const capabilities = [
	{
		number: '01',
		title: '...',
		description: '...',
	},
	// ...
];
```

Then render through a reusable component.

However, do not create a CMS or complex content system before the project needs one.

---

# 49. Copy Integrity

Copy must remain faithful to:

`NEXUS_BRAND_AND_VOICE.md`

Implementation agents must not casually rewrite approved copy.

If copy appears awkward because of layout constraints:

1. adjust layout first
2. adjust typography second
3. only then propose copy changes

Do not silently rewrite positioning language.

---

# 50. Voice Rules

The implementation must preserve:

- confidence
- clarity
- restraint
- specificity
- intelligence
- directness

Avoid:

- hype
- buzzword stacking
- empty superlatives
- fake urgency
- excessive exclamation points
- generic AI language
- corporate filler

The site should sound like a highly capable firm, not a marketing template.

---

# 51. Interaction States

Every interactive component should define:

```text
default
hover
focus
active
disabled
loading
success
error
```

where applicable.

Do not design only the default state.

---

# 52. Hover Behavior

Desktop hover states should be subtle and purposeful.

Good:

```text
slight translation
opacity shift
border shift
underline animation
image crop movement
```

Avoid:

```text
huge scaling
rotation
glowing neon
dramatic color inversion
```

unless specifically called for by the visual direction.

---

# 53. Cursor Effects

If a custom cursor is implemented, it must be considered an enhancement.

Never make core navigation dependent on it.

Requirements:

- disabled on touch devices
- disabled/reduced for reduced-motion users
- does not interfere with pointer events
- does not reduce accessibility
- remains performant

If the cursor effect does not materially improve the experience, omit it.

---

# 54. Viewport Integrity

The page must not produce:

- horizontal scrolling
- clipped headlines
- broken grids
- overlapping navigation
- off-screen CTAs
- inaccessible interactive elements

Test at unusual widths, not only standard device presets.

---

# 55. Mobile Typography Testing

Large headlines must be tested at:

```text
320px
375px
390px
430px
```

Check for:

- awkward line breaks
- orphan words
- excessive height
- CTA displacement
- collision with decorative elements

Do not solve all headline problems with `<br />`.

Use intentional line breaks only when they are part of the art direction.

---

# 56. Desktop Typography Testing

Test at:

```text
1024px
1280px
1440px
1728px
1920px
```

The composition should become more spacious rather than simply larger.

At very large widths:

- constrain text
- preserve whitespace
- prevent huge line lengths
- avoid empty dead zones

---

# 57. Browser Testing

At minimum test:

- Chrome
- Safari
- Firefox

Pay particular attention to:

- font rendering
- sticky positioning
- viewport behavior
- animations
- CSS gradients
- backdrop effects
- mobile Safari

---

# 58. Quality Gates

Before considering implementation complete:

### Build

```bash
pnpm build
```

must pass.

### Lint

```bash
pnpm lint
```

must pass.

### Type checking

If a dedicated command exists:

```bash
pnpm typecheck
```

must pass.

### Tests

If tests exist:

```bash
pnpm test
```

must pass.

No known build or lint errors should be left unresolved.

---

# 59. Visual QA

Technical correctness is not sufficient.

Perform a visual review at minimum at:

```text
mobile
tablet
desktop
large desktop
```

Evaluate:

- hierarchy
- spacing
- typography
- alignment
- visual rhythm
- contrast
- CTA prominence
- image quality
- motion
- responsive behavior

---

# 60. The 5-Second Test

Within approximately five seconds of landing on the page, a visitor should understand:

```text
What is this?
Who is it for?
Why should I care?
What can I do next?
```

If the visual design is beautiful but those answers are unclear, the implementation has failed.

---

# 61. The Squint Test

Blur or mentally squint at the page.

The intended hierarchy should still be obvious:

```text
1. Hero statement
2. Supporting message
3. Primary CTA
4. Major proof / capability
5. Secondary content
```

If every element has equal visual weight, the design has failed.

---

# 62. The Template Test

Ask:

> Could this page be mistaken for a premium SaaS template?

If yes, continue refining.

Specifically inspect for:

- repetitive cards
- excessive rounded corners
- generic gradients
- predictable centered layouts
- excessive icons
- identical section structures
- unnecessary glassmorphism

NEXUS must retain its own visual identity.

---

# 63. The Restraint Test

Remove:

- one decorative gradient
- one animation
- one border
- one icon
- one visual effect

If the design becomes substantially worse, the effect may be justified.

If nothing changes, remove it permanently.

---

# 64. Conversion Test

Every major section should support the visitor's progression:

```text
Attention
    ↓
Understanding
    ↓
Credibility
    ↓
Desire
    ↓
Action
```

Do not introduce visual spectacle that interrupts this progression.

---

# 65. Error Prevention for Coding Agents

Before modifying an existing component:

1. inspect the current implementation
2. identify existing conventions
3. inspect related components
4. check whether a design token already exists
5. avoid creating duplicate patterns
6. preserve working functionality

Never overwrite existing working code simply because a cleaner-looking implementation is possible.

---

# 66. Implementation Sequence

Build in this order.

## Phase 1 — Foundation

- inspect repository
- verify stack
- verify existing scripts
- establish tokens
- establish fonts
- establish global styles
- establish container/layout primitives

## Phase 2 — Shell

- root layout
- navigation
- page background
- global typography
- footer

## Phase 3 — Hero

- hero composition
- headline
- supporting copy
- CTA
- hero visual
- responsive behavior

## Phase 4 — Core Content

Implement the sections in the exact order defined by:

`NEXUS_PAGE_BLUEPRINT.md`

## Phase 5 — Proof / Conversion

- proof
- testimonials
- work
- final CTA
- footer conversion path

## Phase 6 — Motion

Only after the static composition is correct:

- micro interactions
- section reveals
- hero signature motion
- hover behavior

## Phase 7 — QA

- responsive
- accessibility
- performance
- browser testing
- build
- lint
- final visual review

---

# 67. Do Not Start With Animation

This is a hard rule.

The correct sequence is:

```text
structure
→ typography
→ spacing
→ composition
→ imagery
→ interaction
→ motion
```

Never:

```text
animation
→ gradients
→ effects
→ cards
→ discover the hierarchy later
```

---

# 68. Design Token Implementation

Centralize recurring values.

Conceptually:

```css
:root {
	--nexus-bg: ...;
	--nexus-fg: ...;
	--nexus-muted: ...;
	--nexus-border: ...;
	--nexus-accent: ...;

	--nexus-content-max: ...;

	--nexus-radius-sm: ...;
	--nexus-radius-md: ...;

	--nexus-section-space: ...;
}
```

Use the actual values defined by the design system.

Avoid repeated magic numbers.

---

# 69. Tailwind Usage

Tailwind should accelerate implementation, not become an excuse for unreadable JSX.

Good:

```tsx
<section className="border-t border-white/10 py-24 md:py-32">
```

Less desirable:

```tsx
<div className="relative isolate overflow-hidden px-[17px] pt-[137px] pb-[93px] ...">
```

If a visual pattern becomes complex or repeated, move the logic into a component or CSS abstraction.

---

# 70. CSS Usage

Use CSS when it produces a clearer implementation.

Especially appropriate for:

- complex responsive grids
- custom typography behavior
- pseudo-elements
- decorative systems
- keyframe animations
- background compositions
- advanced layout relationships

Do not force every visual treatment into utility classes.

---

# 71. Icons

Use Lucide icons where an icon is actually necessary.

Prefer:

```tsx
<ArrowUpRight />
```

over manually drawn SVGs for common interface symbols.

Icons should generally be:

- small
- consistent
- optically balanced
- secondary to text

Do not use icons as decoration merely to fill empty space.

---

# 72. Navigation Anchors

If sections are reachable via navigation:

```tsx
<section id="work">
```

Use semantic IDs.

Anchor scrolling should account for sticky header height where necessary.

---

# 73. Forms and Analytics

If analytics are present, instrument only meaningful events.

Examples:

```text
primary_cta_click
contact_form_start
contact_form_submit
case_study_click
```

Do not add excessive event tracking.

Respect privacy requirements.

---

# 74. External Services

Do not introduce external services without explicit project need.

If an integration is required:

1. document why
2. document environment variables
3. document setup
4. provide a graceful failure state
5. ensure local development still works where practical

Never hardcode secrets.

---

# 75. Environment Variables

Use:

```text
.env.local
```

for local secrets.

Provide:

```text
.env.example
```

when environment variables are required.

Never commit credentials.

---

# 76. Production Readiness

Before calling the site production-ready:

- no placeholder copy
- no placeholder images
- no broken links
- no console errors
- no layout overflow
- no missing metadata
- no fake proof
- no dead CTAs
- no inaccessible controls
- no obvious responsive defects
- build passes
- lint passes

---

# 77. Definition of Done

The NEXUS website is done when:

### Brand

- [ ] Brand voice is consistent.
- [ ] Visual identity is unmistakable.
- [ ] Copy does not drift into generic agency language.

### Design

- [ ] Hierarchy is obvious.
- [ ] Typography feels intentional.
- [ ] Spacing feels premium.
- [ ] Visual rhythm varies naturally.
- [ ] Decorative elements remain restrained.

### Conversion

- [ ] Primary CTA is obvious.
- [ ] Visitor understands the offer quickly.
- [ ] Proof supports credibility.
- [ ] CTA appears at appropriate points.
- [ ] No section distracts from the conversion path.

### Responsive

- [ ] 320px works.
- [ ] 375px works.
- [ ] 390px works.
- [ ] 430px works.
- [ ] Tablet works.
- [ ] 1024px works.
- [ ] 1280px works.
- [ ] 1440px works.
- [ ] 1920px works.
- [ ] No horizontal overflow exists.

### Accessibility

- [ ] Semantic HTML is used.
- [ ] Keyboard navigation works.
- [ ] Focus states are visible.
- [ ] Color contrast is sufficient.
- [ ] Images have appropriate alt text.
- [ ] Reduced motion is respected.

### Engineering

- [ ] TypeScript passes.
- [ ] Lint passes.
- [ ] Build passes.
- [ ] No unnecessary client components exist.
- [ ] No unnecessary dependencies were added.
- [ ] No secrets are committed.
- [ ] No console errors remain.

### Polish

- [ ] Hover states are intentional.
- [ ] Motion is subtle.
- [ ] Images are optimized.
- [ ] Typography has been visually inspected.
- [ ] Mobile has been reviewed independently.
- [ ] The site does not feel template-generated.

---

# 78. Agent Operating Rules

When implementing NEXUS, the coding agent should follow these rules:

1. **Read the documentation before coding.**
2. **Do not invent a new design direction.**
3. **Do not replace approved copy casually.**
4. **Do not add generic SaaS patterns.**
5. **Do not overuse cards.**
6. **Do not overuse gradients.**
7. **Do not animate everything.**
8. **Do not add dependencies without justification.**
9. **Do not sacrifice accessibility for aesthetics.**
10. **Do not sacrifice performance for effects.**
11. **Do not declare success based solely on a passing build.**
12. **Perform visual QA.**
13. **Fix the composition before adding more decoration.**
14. **Prefer restraint when uncertain.**
15. **When two implementation choices are equally valid, choose the simpler one.**

---

# 79. Priority Hierarchy

When implementation decisions conflict, use this hierarchy:

```text
1. Conversion clarity
2. Brand integrity
3. Content hierarchy
4. Accessibility
5. Responsive integrity
6. Visual quality
7. Performance
8. Maintainability
9. Decorative sophistication
```

Decorative sophistication must never outrank clarity.

---

# 80. Final Standard

The goal is not to produce a technically correct website.

The goal is to produce a website that feels like it came from a **top-tier digital agency with exceptional art direction, engineering discipline, and commercial awareness**.

The final experience should communicate:

```text
precision
+
intelligence
+
taste
+
confidence
+
restraint
```

It should feel expensive without relying on obvious luxury tropes.

It should feel modern without chasing trends.

It should feel technically sophisticated without becoming a developer showcase.

It should feel persuasive without feeling desperate.

Most importantly:

> **The implementation should make the visitor believe NEXUS is exceptionally good at creating clarity, systems, and outcomes.**

If an implementation choice makes the site prettier but less clear, choose clarity.

If it makes the site more impressive but less credible, choose credibility.

If it makes the code clever but the experience worse, choose the experience.

**Build the system. Do not decorate the template.**

---

**End of `NEXUS_IMPLEMENTATION_SPEC.md`**
