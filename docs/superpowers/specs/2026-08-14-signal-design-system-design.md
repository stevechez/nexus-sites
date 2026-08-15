# Signal Design System — Design Spec

**Status:** Approved by user, proceeding to implementation plan.
**Supersedes:** The cream/bone/terracotta editorial-serif identity built in Phases 1–8. That identity is explicitly deprecated — do not preserve it for compatibility.

## 1. Why this exists

User feedback on the shipped v1 design: rated 3/10, "absolutely hate this design." Root cause identified during brainstorming: the v1 palette (warm cream background, high-contrast serif display, terracotta accent) is close to one of the most recognized "AI-generated design" defaults, which reads as generic/template-like regardless of execution quality.

Two rounds of visual brainstorming (via the superpowers visual-companion tool) converged on a direction called **Signal**, with one correction applied mid-process: the first pass leaned on literal technical/developer iconography (grid-line textures, fake coordinate labels, monospace-as-theme) which the user correctly rejected — "these people are extremely good" is the target impression, not "this website is pretending to be a spacecraft control panel." The corrected direction separates **precision as the aesthetic** from **technical signifiers as decoration**.

## 2. Design principle (binding for all implementation work)

> Do not make "technical" the aesthetic. Make **precision** the aesthetic.
>
> Every visual device must improve hierarchy, orientation, storytelling, or conversion. If removing an element makes the page stronger, remove it. If a section feels generic, redesign it rather than accepting it because it technically satisfies a requirement.

Concretely, this means:
- No decorative grid-line/blueprint textures.
- No fake technical metadata (coordinate labels, index numbers) that don't correspond to real content.
- Monospace (JetBrains Mono) is reserved for **genuine metadata** — project category tags, numbered sequence steps (Process, Work), not used as a sitewide personality device (not eyebrows, not CTA buttons, not body copy).
- Precision is communicated through: typographic confidence, disciplined spacing rhythm, restrained color (one accent, used sparingly), clean geometry, and high-quality interaction states — not through surface-level "developer aesthetic" signifiers.

## 3. Architecture: engine vs. skin

Per user direction, this design system will eventually be reskinned for other local-business verticals (contractor, restaurant, professional services, etc.). The implementation must separate:

**The engine (fixed, reusable across verticals):**
- Type scale and hierarchy rules
- Spacing scale and rhythm
- Grid/composition and responsive breakpoints
- Component structure (Container, Button, Card patterns, section anatomy)
- Motion timing curves and interaction patterns
- Accessibility patterns (focus states, semantic structure)
- Conversion patterns (CTA placement/hierarchy, form structure)

**The skin (swappable per vertical — Studio is the first, reference implementation):**
- Accent hue and color token values
- Font family choices (display/body/mono selections)
- Imagery/photography style and abstract-mark motifs
- Copy voice/register
- Radius scale personality (sharper vs. softer)

**Implementation implication:** color and font-family values must live as CSS custom properties in a single token layer (already the pattern from Phase 1's `@theme inline` block), not hardcoded per-component. This spec defines Studio's specific token values; a future vertical swaps the token values, not the components.

Out of scope for this pass: actually building a second vertical's skin, or a runtime theme-switcher UI. We are building one skin (Studio/Signal, dark) correctly, with the token architecture structured so a second skin is a values swap, not a rewrite.

## 4. Dark-first, with a real toggle

Correction after initial review: this pass includes an actual light/dark toggle, not just token architecture for a hypothetical future one. "Dark-first" means dark is the default on first visit — the toggle does not follow OS `prefers-color-scheme`, it defaults every new visitor to dark (a deliberate brand choice, not a system-preference passthrough) — with an explicit toggle control to switch to light. The user's explicit choice is remembered (`localStorage`) across visits.

**New dependency: `next-themes`.** Implementing flash-free theme switching correctly in a Next.js App Router / RSC app (no flash of the wrong theme on load, SSR-safe) is a solved problem with real edge cases (blocking inline script before paint, hydration mismatch avoidance). `next-themes` is the small, standard library for this rather than hand-rolling it — justified as "necessary" under the project's no-unnecessary-dependencies rule because reimplementing it correctly is non-trivial and this exact problem is what the library exists to solve.

Both themes are fully realized token sets (below), not a placeholder — the toggle needs a real light theme to switch to.

## 5. Design tokens

### Color (dark, Studio skin)

| Token | Value | Use |
|---|---|---|
| `--color-canvas` | `#0B0C0E` | Page background |
| `--color-surface` | `#16171B` | Raised panels, cards |
| `--color-surface-hover` | `#1C1E23` | Hover state on raised surfaces |
| `--color-ink` | `#F5F4F1` | Primary text (warm white, not stark #FFF) |
| `--color-muted` | `rgba(245,244,241,0.6)` | Secondary text — translucent ink, not a separate solid color |
| `--color-line` | `rgba(255,255,255,0.10)` | Borders/dividers on dark |
| `--color-signal` | `#F4A73D` | The one accent — CTAs, eyebrows, focus rings, key emphasis |
| `--color-signal-ink` | `#0B0C0E` | Text/icon color when placed on `--color-signal` backgrounds |

Rationale for amber over blue/violet: this space (dev-tool-adjacent dark UIs) is saturated with blue/violet accents (Linear, Vercel, Framer). A warm accent keeps some conceptual continuity with the brand's human/creative side while still being unambiguously premium and confident against near-black. Contrast-checked: `#F4A73D` on `#0B0C0E` exceeds AA for both normal and large text.

### Color (light, Studio skin — same semantic tokens, switched via toggle)

| Token | Value | Use |
|---|---|---|
| `--color-canvas` | `#FAFAF8` | Page background |
| `--color-surface` | `#FFFFFF` | Raised panels, cards |
| `--color-surface-hover` | `#F1F0EC` | Hover state on raised surfaces |
| `--color-ink` | `#0B0C0E` | Primary text |
| `--color-muted` | `rgba(11,12,14,0.6)` | Secondary text |
| `--color-line` | `rgba(11,12,14,0.10)` | Borders/dividers on light |
| `--color-signal` | `#B5751B` | Accent — deepened from the dark-theme amber to hold AA contrast on a light background |
| `--color-signal-ink` | `#FAFAF8` | Text/icon color on `--color-signal` backgrounds |

Same token names, same roles — components reference `--color-*` semantically and never a raw hex, so the toggle is purely a values swap on the same set of custom properties (`next-themes` swaps a `data-theme` attribute on `<html>`; the token block picks up the matching values).

### Typography

| Role | Family | Weights | Use |
|---|---|---|---|
| Display | Space Grotesk | 500, 600, 700 | H1–H3, hero/section headlines |
| Body/UI | Inter | 400, 500, 600 | Body copy, nav, buttons, eyebrows |
| Mono | JetBrains Mono | 400, 500 | Sequence numbers (Process, Work), metadata tags (Work project type) — nowhere else |

Both Space Grotesk and JetBrains Mono replace DM Serif Display entirely; Inter replaces Manrope (closer to the reference aesthetic family and pairs more neutrally with Space Grotesk than Manrope does).

### Shape

Slightly tighter than v1's soft 28–32px radii — precision over cushion:
- Large surfaces (hero panel, cards): 16–20px
- Controls (buttons): pill (unchanged — still correct for this weight of UI)
- Small tags/badges: pill or 6–8px

### Motion

Keep the existing `fade-up` reveal keyframe and `cubic-bezier(0.16,1,0.3,1)` easing (already well-judged, not part of what user rejected) and the nav scroll-shrink behavior. Add one refined addition: a subtle scale/translate on primary CTA hover (already partially present via `-translate-y-1`) — no new gimmicks. `prefers-reduced-motion` handling carries over unchanged.

## 6. Section-by-section rebuild plan

The v1 site used a light-canvas-with-one-dark-section (Problems) rhythm — that contrast device disappears when the whole site is dark. Replacement rhythm strategy: alternate `--color-canvas` and `--color-surface` between sections (a subtle, not stark, value shift), reserve `--color-signal` as a full-bleed block for exactly one moment (the final CTA, mirroring v1's structural role for that section), and let generous spacing + typography do most of the rhythm work rather than background-color alternation.

- **Header:** dark by default, blurred, `--color-canvas` at low opacity; Space Grotesk wordmark; unchanged scroll-shrink/mobile-menu behavior (Phase 2 logic stays, tokens change). Adds a theme toggle control (icon button, same treatment as the existing mobile-menu button) alongside the primary CTA on both desktop and mobile.
- **Hero:** Full dark canvas. Re-think the v1 "dark panel on light page" composition — with the whole page dark, that contrast is gone. Decision: the panel becomes a `--color-surface` raised card, distinguished from the canvas by a `--color-line` border plus a soft outer shadow (real, subtle elevation — not a stark color jump), and carries one small confident signal-colored touch (e.g., the arrows in "Strategy → Design → Software" or a status dot) rather than relying on canvas-vs-panel contrast to do all the work. Headline in Space Grotesk. Keep the two-CTA structure and the entrance reveal.
- **Work:** Cards become `--color-surface` on `--color-canvas`. Abstract SVG marks recolored (currently ink-on-bone) to signal/ink-on-surface. The project-type label (e.g. "AI / Business Intelligence") moves to JetBrains Mono — this is genuine metadata, the one legitimate mono use case here.
- **Problems:** No longer needs to be "the dark section" for contrast (everything is dark now) — becomes a `--color-surface` block instead to still read as a distinct beat, with the existing hinge-marker device to Capabilities kept (it's a real orientation device, not decoration) restyled in signal/dark tokens.
- **Capabilities, Process:** `--color-canvas`, divided-row list pattern kept structurally, mono only on Process/index numbers.
- **Proof:** `--color-canvas`, blockquote moves from serif to Space Grotesk.
- **About:** `--color-canvas` or `--color-surface` (whichever keeps rhythm from the preceding section).
- **Final CTA:** Keep as the one full-bleed `--color-signal` block — same structural role as v1's terracotta block, now amber, with dark ink text and the existing form recolored for the new dark-on-amber-panel or ink-panel treatment.
- **Footer:** `--color-canvas` or slightly darker, unchanged structurally.
- **Error/not-found pages, OG image, favicon:** must be regenerated against the new tokens — the Phase 8 work (opengraph-image.tsx, icon.tsx, error.tsx, not-found.tsx) currently references v1 tokens/fonts and must be updated, not left inconsistent.

## 7. Explicitly out of scope for this pass

- A second vertical's actual skin (contractor/restaurant/etc.) — only the architecture that would support one.
- New copy/content changes. "Software built like it has to actually work" appeared only as illustrative placeholder text in the brainstorm mockups, not a proposed copy change — it was never put to the user as a decision. Existing site copy (e.g. the current hero headline "Your business deserves a better digital presence.") carries over unchanged unless a future request asks to revisit it.
- Any new integrations (analytics, email, legal pages) — unrelated to this visual overhaul, already flagged as deferred in the Phase 8 summary.

## 8. Definition of done

- Every section rebuilt against Signal tokens — no remaining references to the old ink/bone/terracotta/DM-Serif-Display values anywhere in the codebase.
- `pnpm lint` and `pnpm build` clean.
- Visual QA pass across the same breakpoint set used in Phase 7 (1440/1280/1024/768/390/375), plus interaction-state verification (focus, hover, mobile menu, form states) against the new dark tokens.
- Theme toggle verified in both directions: defaults to dark on first visit, switches cleanly to the light token set, choice persists across a reload, no flash of the wrong theme.
- Contrast-checked: text/UI on both the dark and light surfaces meets AA.
- The result should not read as "the same template with colors inverted" — composition, not just palette, should feel deliberately rebuilt per section above.
