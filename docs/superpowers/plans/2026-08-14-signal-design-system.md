# Signal Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the entire cream/bone/terracotta/DM-Serif-Display visual identity with the dark-first "Signal" design system (Space Grotesk + Inter + JetBrains Mono, one amber accent, restrained precision aesthetic) across every page, component, and generated asset, including a real light/dark theme toggle.

**Architecture:** A semantic CSS custom-property token layer (`--color-canvas`, `--color-surface`, `--color-ink`, `--color-muted`, `--color-line`, `--color-signal`, `--color-signal-ink`) swapped via a `data-theme` attribute on `<html>` (managed by `next-themes`), consumed everywhere through Tailwind v4 `@theme inline` mappings so components never reference raw hex. Components are rebuilt file-by-file against these tokens; no new components beyond a `ThemeProvider` wrapper and a `ThemeToggle` button.

**Tech Stack:** Next.js App Router, TypeScript, Tailwind CSS v4, `next-themes` (new dependency), `lucide-react` (existing, for toggle icons), `next/font/google`, `next/og`.

**Spec:** `docs/superpowers/specs/2026-08-14-signal-design-system-design.md`

**Note on "tests" in this plan:** this project has no test runner configured (Jest/Vitest/Playwright), and adding one is out of scope for this visual rebuild. Each task's verification step is `pnpm lint` + `pnpm build` (must be clean) plus a concrete manual check (dev server + browser) where the task changes visible behavior — this is the project's existing, established QA pattern from Phases 1–8, not a deviation.

## Global Constraints

- No remaining references anywhere in the codebase to the old tokens: `bg-ink`, `bg-bone`, `bg-surface`/`text-accent`/`text-accent-soft`/`text-stone` (old names), DM Serif Display, Manrope. Every color/font reference must go through the new semantic tokens defined in this plan.
- Dark is the default theme on first visit; does **not** follow `prefers-color-scheme` (`enableSystem={false}` on `next-themes`).
- JetBrains Mono is used **only** for: numbered index labels (Work, Capabilities, Process) and the Work project-type tag. Never for eyebrows, CTA button text, or body copy.
- `pnpm lint` and `pnpm build` must be clean after every task.
- No fabricated content changes — existing copy (headlines, body text) carries over unchanged; only markup/class names change.
- Respect `prefers-reduced-motion` (already handled globally in `globals.css`; do not regress it).

---

## Task 1: Dependencies and font setup

**Files:**
- Modify: `package.json`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces: CSS variables `--font-space-grotesk`, `--font-inter`, `--font-jetbrains-mono` (via `next/font` `variable` option, applied as classNames on `<html>`) — consumed by Task 2's `@theme inline` block.
- Produces: `<ThemeProvider>` usage wrapping `{children}` — consumed by Task 3, which creates the component this imports.

- [ ] **Step 1: Add `next-themes` to `package.json`**

In `package.json`, add to `dependencies` (alphabetical, matching existing style):

```json
    "lucide-react": "latest",
    "next": "latest",
    "next-themes": "latest",
    "react": "latest",
```

- [ ] **Step 2: Install**

Run: `pnpm install`
Expected: `next-themes` added to `dependencies`, lockfile updated, no errors.

- [ ] **Step 3: Replace fonts and add ThemeProvider in `src/app/layout.tsx`**

Replace the entire file with:

```tsx
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// Set SITE_URL once a production domain exists (e.g. via `vercel env`).
// Falls back to localhost so metadata resolution never breaks in dev.
const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

const title = "Studio — Digital Products & AI Systems";
const description =
  "A premium digital and AI studio building high-performance websites, practical AI systems, and custom business platforms.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Studio",
  },
  description,
  openGraph: {
    title,
    description,
    siteName: "Studio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0C0E",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

`suppressHydrationWarning` on `<html>` is required by `next-themes` — it sets `data-theme` via a blocking inline script before React hydrates, which would otherwise trigger a hydration-mismatch warning.

- [ ] **Step 4: Verify (will fail until Task 3 exists — expected)**

Run: `pnpm build`
Expected: FAIL with a module-not-found error for `@/components/theme-provider`. This confirms the import is wired correctly; Task 3 creates the missing file.

- [ ] **Step 5: Commit**

```bash
git add package.json pnpm-lock.yaml src/app/layout.tsx
git commit -m "feat(signal): add next-themes, swap to Space Grotesk/Inter/JetBrains Mono fonts"
```

---

## Task 2: Signal token system in `globals.css`

**Files:**
- Modify: `src/app/globals.css`

**Interfaces:**
- Consumes: `--font-space-grotesk`, `--font-inter`, `--font-jetbrains-mono` (from Task 1).
- Produces: Tailwind utilities `bg-canvas`, `bg-surface`, `bg-surface-hover`, `text-ink`/`bg-ink`/`border-ink`, `text-muted`, `border-line`, `bg-signal`/`text-signal`/`border-signal`, `text-signal-ink`/`bg-signal-ink`, `font-sans` (Inter, default), `font-display` (Space Grotesk), `font-mono` (JetBrains Mono) — consumed by every component task below.

- [ ] **Step 1: Replace the entire file**

```css
@import "tailwindcss";

@theme inline {
  --color-canvas: var(--canvas);
  --color-surface: var(--surface);
  --color-surface-hover: var(--surface-hover);
  --color-ink: var(--ink);
  --color-muted: var(--muted);
  --color-line: var(--line);
  --color-signal: var(--signal);
  --color-signal-ink: var(--signal-ink);

  --font-sans: var(--font-inter);
  --font-display: var(--font-space-grotesk);
  --font-mono: var(--font-jetbrains-mono);
}

/* Dark is the default and the primary Signal theme (docs/superpowers/specs/2026-08-14-signal-design-system-design.md). */
:root,
[data-theme="dark"] {
  --canvas: #0b0c0e;
  --surface: #16171b;
  --surface-hover: #1c1e23;
  --ink: #f5f4f1;
  --muted: rgba(245, 244, 241, 0.6);
  --line: rgba(255, 255, 255, 0.1);
  --signal: #f4a73d;
  --signal-ink: #0b0c0e;
}

[data-theme="light"] {
  --canvas: #fafaf8;
  --surface: #ffffff;
  --surface-hover: #f1f0ec;
  --ink: #0b0c0e;
  --muted: rgba(11, 12, 14, 0.6);
  --line: rgba(11, 12, 14, 0.1);
  --signal: #b5751b;
  --signal-ink: #fafaf8;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--color-canvas);
  color: var(--color-ink);
  font-family: var(--font-sans), ui-sans-serif, system-ui, sans-serif;
  transition: background-color 0.2s ease, color 0.2s ease;
}

h1,
h2,
h3,
h4 {
  font-family: var(--font-display), ui-sans-serif, sans-serif;
}

::selection {
  background: var(--color-signal);
  color: var(--color-signal-ink);
}

/* Entrance reveal used for the hero and the mobile nav panel. Fill-mode
   "both" holds the element hidden until its (optionally staggered) delay
   elapses. Neutralized to near-instant by the reduced-motion rule below. */
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

a,
button {
  -webkit-tap-highlight-color: transparent;
}

/* Visible, on-brand focus state for every interactive element. Form fields
   use their own underline focus treatment and are intentionally excluded. */
a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--color-signal);
  outline-offset: 3px;
  border-radius: 2px;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  body {
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Verify build still fails only on the missing ThemeProvider**

Run: `pnpm build`
Expected: Same single failure as Task 1 Step 4 (missing `@/components/theme-provider`) — confirms this file has no syntax errors of its own.

- [ ] **Step 3: Commit**

```bash
git add src/app/globals.css
git commit -m "feat(signal): replace token system with dark/light Signal color tokens"
```

---

## Task 3: Theme provider and toggle component

**Files:**
- Create: `src/components/theme-provider.tsx`
- Create: `src/components/ui/theme-toggle.tsx`

**Interfaces:**
- Produces: `ThemeProvider` component, default export style `{ children, ...props }` matching `next-themes`' `ThemeProvider` props — consumed by `layout.tsx` (Task 1).
- Produces: `ThemeToggle` component (no props) — consumed by `SiteHeader` (Task 5).
- Consumes: `useTheme` from `next-themes`, `Sun`/`Moon` from `lucide-react` (both already available after Task 1).

- [ ] **Step 1: Create `src/components/theme-provider.tsx`**

```tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
```

- [ ] **Step 2: Verify the build's missing-module error is gone**

Run: `pnpm build`
Expected: Progresses past the `theme-provider` import. May still fail later on missing token classes in components that haven't been updated yet — that's expected and resolved by later tasks. If it fails specifically on `Cannot find module '@/components/theme-provider'`, stop and fix Step 1.

- [ ] **Step 3: Create `src/components/ui/theme-toggle.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // Avoid a hydration mismatch: render an inert placeholder of the same
    // size until the client knows the real resolved theme.
    return <div className="h-10 w-10" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface"
    >
      {isDark ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
```

- [ ] **Step 4: Lint**

Run: `pnpm lint`
Expected: Clean (these two new files are self-contained and use only existing patterns).

- [ ] **Step 5: Commit**

```bash
git add src/components/theme-provider.tsx src/components/ui/theme-toggle.tsx
git commit -m "feat(signal): add ThemeProvider wrapper and ThemeToggle button"
```

---

## Task 4: Update `Button` primitive to Signal tokens

**Files:**
- Modify: `src/components/ui/button.tsx`
- Read (no change needed — layout-only, uses no color tokens): `src/components/ui/container.tsx`

**Interfaces:**
- Produces: `<Button variant="primary" | "secondary">` — `variant` now has **two** options, not three. The old `"inverse"` variant is removed; every existing call site using `variant="inverse"` must be updated to omit `variant` (defaults to `"primary"`) in the tasks that touch those files (Task 11, ContactForm).
- Consumes: `bg-signal`, `text-signal-ink`, `border-line`, `text-ink`, `bg-surface` (from Task 2).

- [ ] **Step 1: Replace the variants and remove `inverse`**

In `src/components/ui/button.tsx`, replace the `variants` object and its doc comments:

```tsx
const variants = {
  /** Solid signal accent — the primary "Start a Project" treatment. */
  primary: "bg-signal text-signal-ink hover:-translate-y-1",
  /** Outlined — pairs with primary as "See Our Work". */
  secondary: "border border-line text-ink hover:bg-surface",
} as const;
```

This replaces the old three-variant block (`primary`/`secondary`/`inverse` using `bg-ink`/`bg-bone` tokens). Leave the rest of the file (`baseStyles`, the `LinkProps`/`ButtonElementProps` union, the `Button` function body) unchanged — only the `variants` object changes.

- [ ] **Step 2: Search for now-broken `variant="inverse"` usages**

Run: `grep -rn 'variant="inverse"' src/`
Expected output: one match, in `src/components/sections/contact-form.tsx` (not yet updated — Task 11 fixes it). Confirm there are no other matches; if there are, note them for Task 11 as well.

- [ ] **Step 3: Lint**

Run: `pnpm lint`
Expected: Clean (TypeScript will not error here since `variant` is optional and `contact-form.tsx`'s `variant="inverse"` is a string literal that no longer matches the narrowed type — but ESLint won't catch a type error; that surfaces in the build/typecheck step next).

- [ ] **Step 4: Build (expected to fail — confirms the type is enforced)**

Run: `pnpm build`
Expected: FAIL with a TypeScript error in `contact-form.tsx` — `"inverse"` is not assignable to type `"primary" | "secondary" | undefined"`. This confirms the variant removal is type-safe; Task 11 fixes the call site.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/button.tsx
git commit -m "feat(signal): update Button to signal/secondary variants, drop inverse"
```

---

## Task 5: Rebuild `SiteHeader` and `SiteFooter`

**Files:**
- Modify: `src/components/site-header.tsx`
- Modify: `src/components/site-footer.tsx`

**Interfaces:**
- Consumes: `ThemeToggle` (Task 3), `Button` primary/secondary (Task 4), `bg-canvas`, `border-line`, `text-ink`, `text-muted` (Task 2).
- No change to exported component names or props — both remain zero-prop components.

- [ ] **Step 1: Replace `src/components/site-header.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { NAV_LINKS, PRIMARY_CTA, SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line backdrop-blur transition-colors duration-300",
        scrolled ? "bg-canvas/95" : "bg-canvas/80"
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between transition-[height] duration-300",
          scrolled ? "h-16" : "h-20"
        )}
      >
        <Link
          href="/"
          className="font-display text-sm font-semibold tracking-[0.18em] text-ink"
        >
          {SITE_NAME.toUpperCase()}
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-ink/80 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
          <Button href={PRIMARY_CTA.href} className="px-5 py-2.5">
            {PRIMARY_CTA.label}
          </Button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
          <Button href={PRIMARY_CTA.href} className="px-4 py-2">
            {PRIMARY_CTA.label}
          </Button>
        </div>
      </Container>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full animate-[fade-up_0.25s_ease-out_both] border-t border-line bg-canvas md:hidden"
        >
          <Container className="flex flex-col py-2 text-base">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-4 text-ink last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center justify-between py-4">
              <span className="text-sm text-muted">Theme</span>
              <ThemeToggle />
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
```

Note: the theme toggle sits inline in the desktop nav, but lives inside the mobile dropdown panel (not the top-level mobile header row) to avoid crowding three controls (toggle, hamburger, CTA) into a 375px header.

- [ ] **Step 2: Replace `src/components/site-footer.tsx`**

```tsx
import { Container } from "@/components/ui/container";
import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-canvas">
      <Container className="flex flex-col gap-10 py-14 text-ink lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.18em]">
            {SITE_NAME.toUpperCase()}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            Digital products, AI systems, and websites built around real
            business problems.
          </p>
        </div>
        <div className="text-sm text-muted">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
```

- [ ] **Step 3: Lint**

Run: `pnpm lint`
Expected: Clean.

- [ ] **Step 4: Commit**

```bash
git add src/components/site-header.tsx src/components/site-footer.tsx
git commit -m "feat(signal): rebuild header/footer with Signal tokens and theme toggle"
```

---

## Task 6: Rebuild `Hero`

**Files:**
- Modify: `src/components/sections/hero.tsx`

**Interfaces:**
- Consumes: `Button` (Task 4), Signal tokens (Task 2).
- No prop/export changes.

**Note:** `hero.tsx` was edited outside this plan's history (external hand-tuning of spacing/tracking/shadow observed mid-project). This task replaces the file wholesale with the Signal version below — the external tweaks are superseded by this redesign, consistent with "treat the current design as disposable."

- [ ] **Step 1: Replace the entire file**

```tsx
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PRIMARY_CTA, SECONDARY_CTA } from "@/lib/site";

const REVEAL = "animate-[fade-up_0.7s_cubic-bezier(0.16,1,0.3,1)_both]";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-canvas">
      <Container className="grid min-h-[78vh] items-center gap-16 py-24 lg:grid-cols-[1.2fr_.8fr] lg:py-28">
        <div>
          <p
            className={`mb-7 text-xs font-semibold uppercase tracking-[0.22em] text-signal ${REVEAL}`}
          >
            Digital + AI Studio
          </p>
          <h1
            className={`max-w-4xl text-6xl font-semibold leading-[0.98] tracking-[-0.02em] text-ink sm:text-7xl xl:text-[6.75rem] ${REVEAL}`}
            style={{ animationDelay: "80ms" }}
          >
            Your business deserves a better digital presence.
          </h1>
          <p
            className={`mt-9 max-w-2xl text-lg leading-8 text-muted sm:text-xl ${REVEAL}`}
            style={{ animationDelay: "160ms" }}
          >
            We design and build high-performance websites, practical AI
            systems, and custom business platforms for companies ready to
            operate at a higher level.
          </p>
          <div
            className={`mt-10 flex flex-col gap-3 sm:flex-row ${REVEAL}`}
            style={{ animationDelay: "240ms" }}
          >
            <Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
            <Button href={SECONDARY_CTA.href} variant="secondary">
              {SECONDARY_CTA.label}
            </Button>
          </div>
        </div>
        <div
          className={`relative min-h-[360px] overflow-hidden rounded-2xl border border-line bg-surface p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)] lg:min-h-[460px] ${REVEAL}`}
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative flex h-full flex-col justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-muted">
              Selected capability
            </span>
            <div>
              <p className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                Strategy <span className="text-signal">→</span> Design{" "}
                <span className="text-signal">→</span> Software
              </p>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted">
                One senior team from the first business question to the final
                shipped experience.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
```

Deliberately removed vs. the old version: the decorative grid-line background texture on the panel (no longer earns its place once the whole page is dark — was purely decorative). Elevation now comes from a real border + soft shadow; the only accent-colored elements are the two arrows, which is the sole "signal touch" called for in the spec.

- [ ] **Step 2: Lint**

Run: `pnpm lint`
Expected: Clean.

- [ ] **Step 3: Manual check — the 1024px regression from Phase 7 must not reappear**

Run: `pnpm dev`, open `http://localhost:3000` in a browser resized to exactly 1024px width. Confirm the headline wraps across 2–3 balanced lines (not one word per line) and the panel sits beside it without overflow. This directly re-tests the bug fixed in Phase 7 (the `xl:text-[…]` breakpoint, not `lg:`, is preserved above).

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/hero.tsx
git commit -m "feat(signal): rebuild hero with Signal tokens, remove decorative grid texture"
```

---

## Task 7: Rebuild `Work`

**Files:**
- Modify: `src/components/sections/work.tsx`

**Interfaces:**
- Consumes: Signal tokens (Task 2). `font-mono` now used for the project-type label (genuine metadata, per spec).
- No prop/export changes; `LeakageMark`/`WorkflowMark`/`VisibilityMark` keep their existing signatures.

- [ ] **Step 1: Replace the entire file**

```tsx
import type { SVGProps } from "react";
import { Container } from "@/components/ui/container";

/**
 * Small abstract marks in the same restrained line language as the hero
 * panel. Not screenshots or product UI — these projects are studio
 * concepts, and the visuals are honest about that.
 */
function markProps(props: SVGProps<SVGSVGElement>): SVGProps<SVGSVGElement> {
  return {
    viewBox: "0 0 200 80",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    className: "h-12 w-auto text-muted",
    ...props,
  };
}

function LeakageMark() {
  return (
    <svg {...markProps({})} aria-hidden="true">
      <line x1="10" y1="64" x2="190" y2="64" />
      <line x1="30" y1="64" x2="30" y2="40" />
      <line x1="55" y1="64" x2="55" y2="28" />
      <line x1="80" y1="64" x2="80" y2="46" />
      <line x1="105" y1="64" x2="105" y2="20" />
      <line x1="130" y1="64" x2="130" y2="52" />
      <path d="M130 52 L156 70" strokeDasharray="2 3" />
      <circle cx="159" cy="72" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WorkflowMark() {
  return (
    <svg {...markProps({})} aria-hidden="true">
      <rect x="14" y="30" width="28" height="20" rx="4" />
      <rect x="86" y="30" width="28" height="20" rx="4" />
      <rect x="158" y="30" width="28" height="20" rx="4" />
      <line x1="42" y1="40" x2="86" y2="40" />
      <line x1="114" y1="40" x2="158" y2="40" />
      <circle cx="64" cy="40" r="2" fill="currentColor" stroke="none" />
      <circle cx="136" cy="40" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function VisibilityMark() {
  return (
    <svg {...markProps({})} aria-hidden="true">
      <circle cx="100" cy="40" r="12" />
      <circle cx="100" cy="40" r="24" />
      <circle cx="100" cy="40" r="36" />
      <line x1="100" y1="40" x2="132" y2="16" />
      <circle cx="132" cy="16" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="78" cy="59" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="68" cy="29" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

const projects = [
  {
    number: "01",
    title: "Financial Leakage Investigator",
    type: "AI / Business Intelligence",
    description:
      "A focused system for finding financial leakage hidden inside ordinary business data.",
    Mark: LeakageMark,
  },
  {
    number: "02",
    title: "Contractor Operations Platform",
    type: "AI / Workflow",
    description:
      "A purpose-built operating layer that turns scattered field information into actionable work.",
    Mark: WorkflowMark,
  },
  {
    number: "03",
    title: "AI Visibility Audit",
    type: "AI / Lead Generation",
    description:
      "A diagnostic experience that makes a business's visibility and trust signals immediately understandable.",
    Mark: VisibilityMark,
  },
];

export function Work() {
  return (
    <section id="work" className="border-t border-line bg-canvas py-24 lg:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
              Selected work
            </p>
            <h2 className="mt-5 text-5xl font-semibold tracking-[-0.02em] text-ink sm:text-6xl">
              Built to solve.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted">
            Concepts built in-house to prove an idea works before we bring
            it to a client. No client work is shown here yet.
          </p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex min-h-[420px] flex-col bg-surface p-7 transition-colors hover:bg-surface-hover sm:p-9"
            >
              <div className="flex items-center justify-between text-xs text-muted">
                <span className="font-mono">{project.number}</span>
                <span className="font-mono">{project.type}</span>
              </div>
              <div className="mt-10 flex h-24 items-center rounded-xl border border-line px-6">
                <project.Mark />
              </div>
              <div className="mt-10 flex-1">
                <h3 className="text-3xl font-semibold tracking-tight text-ink">
                  {project.title}
                </h3>
                <p className="mt-5 text-sm leading-6 text-muted">
                  {project.description}
                </p>
              </div>
              <div className="mt-8">
                <span className="inline-flex rounded-full border border-line px-3 py-1 text-xs text-muted transition-colors group-hover:border-signal group-hover:text-signal">
                  Studio concept
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Lint**

Run: `pnpm lint`
Expected: Clean.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/work.tsx
git commit -m "feat(signal): rebuild Work section with Signal tokens"
```

---

## Task 8: Rebuild `Problems`

**Files:**
- Modify: `src/components/sections/problems.tsx`

**Interfaces:**
- Consumes: Signal tokens (Task 2). Section background moves from a literal dark override (`bg-ink`, only meaningful when the rest of the site was light) to `bg-surface` — one of the two alternating section tones now that the whole site is dark by default.

- [ ] **Step 1: Replace the entire file**

```tsx
import { Container } from "@/components/ui/container";

export function Problems() {
  return (
    <section className="relative bg-surface py-24 lg:py-32">
      <Container className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
          The problem
        </p>
        <div>
          <h2 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
            Your website should not be working against your business.
          </h2>
          <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
            <div>
              <h3 className="text-lg text-ink">Outdated presence</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                A website can quietly undermine trust before a conversation
                ever starts.
              </p>
            </div>
            <div>
              <h3 className="text-lg text-ink">Disconnected tools</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Important work gets trapped between spreadsheets, inboxes,
                and software that was never designed together.
              </p>
            </div>
            <div>
              <h3 className="text-lg text-ink">Missed leverage</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                AI is useful when it removes friction—not when it is added
                as decoration.
              </p>
            </div>
          </div>
          <p className="mt-12 text-sm font-medium text-signal">
            That&apos;s where we start.
          </p>
        </div>
      </Container>

      {/* Straddles the seam into Capabilities below — a real orientation
          device (marks the pain -> solution pivot), not decoration. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-1/2 justify-center"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-signal bg-surface text-lg leading-none text-signal">
          ↓
        </span>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Lint**

Run: `pnpm lint`
Expected: Clean.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/problems.tsx
git commit -m "feat(signal): rebuild Problems section with Signal tokens"
```

---

## Task 9: Rebuild `Capabilities` and `Process`

**Files:**
- Modify: `src/components/sections/capabilities.tsx`
- Modify: `src/components/sections/process.tsx`

**Interfaces:**
- Consumes: Signal tokens (Task 2). Both alternate to `bg-canvas` (Capabilities) and `bg-surface` (Process), continuing the canvas/surface rhythm from Hero (canvas) → Problems (surface) → Capabilities (canvas) → Process (surface).
- Index numbers move to `font-mono` (genuine sequence/index labels).

- [ ] **Step 1: Replace `src/components/sections/capabilities.tsx`**

```tsx
import { Container } from "@/components/ui/container";

const capabilities = [
  [
    "01",
    "Digital Presence",
    "High-performance websites that establish credibility, communicate value quickly, and create a clear path to action.",
  ],
  [
    "02",
    "AI Systems",
    "Practical AI experiences that reduce repetitive work, surface opportunities, and help teams make better decisions.",
  ],
  [
    "03",
    "Business Platforms",
    "Custom software designed around the real workflow instead of forcing the business into someone else's template.",
  ],
];

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-canvas py-24 lg:py-32">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
            Capabilities
          </p>
          <h2 className="mt-5 text-5xl font-semibold tracking-[-0.02em] text-ink sm:text-6xl">
            What we build.
          </h2>
          <p className="mt-5 text-sm leading-6 text-muted">
            Three ways we turn the problems above into leverage.
          </p>
        </div>
        <div className="mt-16 divide-y divide-line border-y border-line">
          {capabilities.map(([number, title, description]) => (
            <div
              key={number}
              className="grid gap-6 py-10 md:grid-cols-[80px_1fr_1.2fr] md:items-start"
            >
              <span className="font-mono text-xs text-muted">{number}</span>
              <h3 className="text-2xl font-semibold text-ink">{title}</h3>
              <p className="max-w-xl text-sm leading-7 text-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Replace `src/components/sections/process.tsx`**

```tsx
import { Container } from "@/components/ui/container";

const steps = [
  [
    "01",
    "Discover",
    "Understand the business, the customer, the friction, and the opportunity before choosing the technology.",
  ],
  [
    "02",
    "Design",
    "Turn the strategy into a clear experience with strong hierarchy, interaction, and visual direction.",
  ],
  [
    "03",
    "Build",
    "Engineer the product with production-quality architecture, performance, accessibility, and maintainability.",
  ],
  [
    "04",
    "Launch",
    "Ship, measure, learn, and improve instead of treating launch day as the finish line.",
  ],
];

export function Process() {
  return (
    <section id="process" className="border-t border-line bg-surface py-24 lg:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
              Process
            </p>
            <h2 className="mt-5 text-5xl font-semibold tracking-[-0.02em] text-ink sm:text-6xl">
              Simple by design.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Senior thinking, direct communication, and no unnecessary layers
            between the problem and the person solving it.
          </p>
        </div>
        <div className="mt-16 grid gap-0 border-t border-line md:grid-cols-4">
          {steps.map(([number, title, description]) => (
            <div
              key={number}
              className="border-b border-line py-9 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0"
            >
              <span className="font-mono text-xs text-muted">{number}</span>
              <h3 className="mt-12 text-2xl font-semibold text-ink">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Lint**

Run: `pnpm lint`
Expected: Clean.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/capabilities.tsx src/components/sections/process.tsx
git commit -m "feat(signal): rebuild Capabilities and Process sections with Signal tokens"
```

---

## Task 10: Rebuild `Proof` and `About`

**Files:**
- Modify: `src/components/sections/proof.tsx`
- Modify: `src/components/sections/about.tsx`

**Interfaces:**
- Consumes: `Button` (Task 4), Signal tokens (Task 2). Proof stays `bg-canvas` (continuing the alternation), About moves to `bg-surface`.
- Proof's blockquote explicitly sets `font-display` (blockquote is not covered by the global `h1–h4` base-layer rule).

- [ ] **Step 1: Replace `src/components/sections/proof.tsx`**

```tsx
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PRIMARY_CTA, SECONDARY_CTA } from "@/lib/site";

export function Proof() {
  return (
    <section className="bg-canvas py-24 lg:py-32">
      <Container className="max-w-5xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
          Proof over promises
        </p>
        <blockquote className="mt-8 font-display text-4xl font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-5xl lg:text-6xl">
          “The strongest agency pitch is a product that already works.”
        </blockquote>
        <p className="mx-auto mt-7 max-w-2xl text-sm leading-6 text-muted">
          We don&apos;t have client testimonials yet. Until we do, the
          concepts in Selected Work are the evidence — real systems built to
          prove the thinking, not slideware.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
          <Button href={SECONDARY_CTA.href} variant="secondary">
            {SECONDARY_CTA.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Replace `src/components/sections/about.tsx`**

```tsx
import { Container } from "@/components/ui/container";

export function About() {
  return (
    <section className="border-t border-line bg-surface py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
          The studio
        </p>
        <div>
          <h2 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
            30 years building software. Now building what businesses
            actually need.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">
            A senior, hands-on approach to digital work: understand the
            business first, then use design and technology to make the
            important parts simpler, faster, and more effective.
          </p>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Lint**

Run: `pnpm lint`
Expected: Clean.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/proof.tsx src/components/sections/about.tsx
git commit -m "feat(signal): rebuild Proof and About sections with Signal tokens"
```

---

## Task 11: Rebuild `FinalCta` and `ContactForm`

**Files:**
- Modify: `src/components/sections/final-cta.tsx`
- Modify: `src/components/sections/contact-form.tsx`

**Interfaces:**
- Consumes: `Button` (Task 4 — now only `primary`/`secondary`), Signal tokens (Task 2), `submitProjectInquiry`/`ProjectInquiryState` (unchanged, from `@/app/actions`).
- Resolves the Task 4 Step 4 build failure: replaces `variant="inverse"` with the default `primary` variant.
- `ContactForm`'s exported signature (`{ ctaLabel: string }`) is unchanged.

- [ ] **Step 1: Replace `src/components/sections/final-cta.tsx`**

```tsx
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/sections/contact-form";
import { PRIMARY_CTA } from "@/lib/site";

export function FinalCta() {
  return (
    <section id="contact" className="bg-signal py-24 text-signal-ink lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1fr_.8fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em]">
            Start a conversation
          </p>
          <h2 className="mt-6 text-5xl font-semibold leading-[.98] tracking-[-0.02em] sm:text-7xl">
            Have a problem worth solving?
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-7 text-signal-ink/70">
            Tell us what you are trying to improve. A short description is
            enough to start.
          </p>
        </div>
        <ContactForm ctaLabel={`${PRIMARY_CTA.label} →`} />
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Replace `src/components/sections/contact-form.tsx`**

```tsx
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitProjectInquiry, type ProjectInquiryState } from "@/app/actions";
import { Button } from "@/components/ui/button";

const initialState: ProjectInquiryState = { status: "idle", message: "" };

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="mt-8 w-full" disabled={pending}>
      {pending ? "Sending…" : label}
    </Button>
  );
}

export function ContactForm({ ctaLabel }: { ctaLabel: string }) {
  const [state, formAction] = useActionState(submitProjectInquiry, initialState);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex min-h-[280px] flex-col justify-center rounded-2xl bg-surface p-6 text-ink sm:p-8"
      >
        <p className="text-lg font-medium">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="rounded-2xl bg-surface p-6 text-ink sm:p-8">
      <label className="block text-sm text-muted" htmlFor="email">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        placeholder="you@company.com"
        className="mt-2 w-full border-b border-line bg-transparent px-0 py-4 text-base text-ink outline-none placeholder:text-muted focus:border-signal"
      />
      <label className="mt-7 block text-sm text-muted" htmlFor="message">
        What are you trying to improve?
      </label>
      <textarea
        id="message"
        name="message"
        rows={4}
        required
        minLength={10}
        placeholder="A few sentences is plenty."
        className="mt-2 w-full resize-none border-b border-line bg-transparent px-0 py-4 text-base text-ink outline-none placeholder:text-muted focus:border-signal"
      />
      {state.status === "error" && (
        <p role="alert" className="mt-4 text-sm text-signal">
          {state.message}
        </p>
      )}
      <SubmitButton label={ctaLabel} />
    </form>
  );
}
```

Note: the submit button now uses the default `primary` (signal-colored) variant rather than the removed `inverse` — it sits inside a `bg-surface` (dark) panel, which itself sits inside the `bg-signal` (amber) section, so the signal-colored button reads as a deliberate callback to the section color rather than a random accent placement.

- [ ] **Step 3: Lint**

Run: `pnpm lint`
Expected: Clean.

- [ ] **Step 4: Build — should now succeed end-to-end for the main page**

Run: `pnpm build`
Expected: Clean build of the `/` route (error/not-found/OG/icon routes are still on old tokens until Task 12 — if they error, that's expected and fixed there; if `/` itself fails, stop and debug before proceeding).

- [ ] **Step 5: Manual check — full form flow against new tokens**

Run: `pnpm dev`, navigate to `/#contact`. Submit an empty form (native validation should block it). Submit a valid email + a message under 10 characters (native `minLength` should block it). Submit a valid email + a real message; confirm the success state renders in the new dark `bg-surface` panel with signal-colored button, no page reload, and the server log shows the submission (per the existing Phase 6 stub).

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/final-cta.tsx src/components/sections/contact-form.tsx
git commit -m "feat(signal): rebuild FinalCta and ContactForm, resolve Button variant removal"
```

---

## Task 12: Rebuild error/not-found pages and generated assets (OG image, icons)

**Files:**
- Modify: `src/app/not-found.tsx`
- Modify: `src/app/error.tsx`
- Modify: `src/app/opengraph-image.tsx`
- Modify: `src/app/icon.tsx`
- Modify: `src/app/apple-icon.tsx`

**Interfaces:**
- Consumes: `SiteHeader`/`SiteFooter` (Task 5), `Button` (Task 4), Signal tokens (Task 2). No signature changes to any of these files — `not-found.tsx` and `error.tsx` keep their Next.js-mandated default export shapes; `opengraph-image.tsx`/`icon.tsx`/`apple-icon.tsx` keep their `size`/`contentType`/`alt` export contract.

- [ ] **Step 1: Replace `src/app/not-found.tsx`**

```tsx
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PRIMARY_CTA } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="bg-canvas">
        <section className="py-32 lg:py-40">
          <Container className="max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
              404
            </p>
            <h1 className="mt-5 text-5xl font-semibold tracking-[-0.02em] text-ink sm:text-6xl">
              This page doesn&apos;t exist.
            </h1>
            <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-muted">
              The link might be broken, or the page may have moved. Here&apos;s
              how to get back on track.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
              <Link
                href="/"
                className="text-sm font-medium text-muted underline underline-offset-4 transition-colors hover:text-ink"
              >
                Back to homepage
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
```

- [ ] **Step 2: Replace `src/app/error.tsx`**

```tsx
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <SiteHeader />
      <main className="bg-canvas">
        <section className="py-32 lg:py-40">
          <Container className="max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
              Something went wrong
            </p>
            <h1 className="mt-5 text-5xl font-semibold tracking-[-0.02em] text-ink sm:text-6xl">
              That wasn&apos;t supposed to happen.
            </h1>
            <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-muted">
              An unexpected error interrupted this page. Try again, or head
              back to the homepage.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button onClick={() => reset()}>Try again</Button>
              <Link
                href="/"
                className="text-sm font-medium text-muted underline underline-offset-4 transition-colors hover:text-ink"
              >
                Back to homepage
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
```

- [ ] **Step 3: Replace `src/app/opengraph-image.tsx`**

```tsx
import { ImageResponse } from "next/og";

export const alt = "Studio — Digital Products & AI Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const HEADLINE = "Your business deserves a better digital presence.";

async function loadDisplayFont(): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600&text=${encodeURIComponent(HEADLINE)}`;
    const css = await fetch(cssUrl).then((res) => res.text());
    const match = css.match(/src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/);
    if (!match) return null;
    const fontResponse = await fetch(match[1]);
    return fontResponse.ok ? await fontResponse.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Image() {
  const fontData = await loadDisplayFont();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0C0E",
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "0.1em",
            color: "#F5F4F1",
          }}
        >
          STUDIO
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              color: "#F4A73D",
              marginBottom: 28,
            }}
          >
            Digital + AI Studio
          </div>
          <div
            style={{
              fontFamily: fontData ? "Space Grotesk" : "sans-serif",
              fontWeight: 600,
              fontSize: 60,
              lineHeight: 1.08,
              color: "#F5F4F1",
              maxWidth: 920,
            }}
          >
            {HEADLINE}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fontData
        ? [{ name: "Space Grotesk", data: fontData, style: "normal", weight: 600 }]
        : undefined,
    },
  );
}
```

- [ ] **Step 4: Replace `src/app/icon.tsx`**

```tsx
import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0C0E",
          color: "#F4A73D",
          fontSize: 20,
          fontWeight: 700,
        }}
      >
        S
      </div>
    ),
    size,
  );
}
```

- [ ] **Step 5: Replace `src/app/apple-icon.tsx`**

```tsx
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0C0E",
          color: "#F4A73D",
          fontSize: 96,
          fontWeight: 700,
        }}
      >
        S
      </div>
    ),
    size,
  );
}
```

- [ ] **Step 6: Lint**

Run: `pnpm lint`
Expected: Clean.

- [ ] **Step 7: Full build — this is the first build expected to be fully clean**

Run: `pnpm build`
Expected: Clean build of every route: `/`, `/_not-found`, `/apple-icon`, `/icon`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`.

- [ ] **Step 8: Manual check — new OG image and icon render correctly**

Run: `pnpm dev`, navigate to `/opengraph-image` and confirm the dark card with Space Grotesk headline and amber eyebrow renders (same visual QA pattern as Phase 8). Navigate to `/icon` and confirm the small dark square with amber "S" renders. Navigate to a nonexistent path (e.g. `/does-not-exist`) and confirm the rebuilt 404 page renders with header/footer intact.

- [ ] **Step 9: Commit**

```bash
git add src/app/not-found.tsx src/app/error.tsx src/app/opengraph-image.tsx src/app/icon.tsx src/app/apple-icon.tsx
git commit -m "feat(signal): rebuild error/not-found pages and generated OG/icon assets"
```

---

## Task 13: Full QA pass — breakpoints, contrast, theme toggle, final verification

**Files:** none (verification-only task).

**Interfaces:** none — this task only reads the app, it doesn't modify code (unless it finds a defect, in which case fix it in the relevant file and note the fix in the commit).

- [ ] **Step 1: Grep for any leftover old-token references**

Run: `grep -rn "bg-ink\|bg-bone\|bg-accent\|text-accent\|border-accent\|accent-soft\|text-stone\|DM_Serif_Display\|Manrope\|font-family:.*Georgia" src/`
Expected: No matches. If any appear, fix them in the relevant file before continuing.

- [ ] **Step 2: Final lint and build**

Run: `pnpm lint && pnpm build`
Expected: Both clean.

- [ ] **Step 3: Start dev server for manual QA**

Run: `pnpm dev` (background), open the site in a browser.

- [ ] **Step 4: Breakpoint sweep**

Using the same breakpoint set as Phase 7 (1440, 1280, 1024, 768, 390/375-equivalent), scroll through every section at each width. Confirm: no horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth` via devtools console at each width), no awkward text wrapping (the 1024px hero check from Task 6 already covered the highest-risk spot), the Problems→Capabilities hinge marker still sits correctly on the seam, mobile menu opens/closes/navigates correctly including the theme-toggle row inside it.

- [ ] **Step 5: Theme toggle verification**

Load the site fresh (clear localStorage or use a private window) — confirm it renders dark by default regardless of OS theme setting. Click the toggle — confirm it switches to the light token set (canvas `#FAFAF8`, ink `#0B0C0E`, signal `#B5751B`) with no flash of the wrong theme during the switch. Reload the page — confirm the choice persisted. Toggle back to dark.

- [ ] **Step 6: Contrast spot-check**

In both themes, verify visually that body text (`text-ink` on `bg-canvas`/`bg-surface`) and the signal accent (`text-signal` on both backgrounds) are clearly legible — both combinations were chosen to exceed WCAG AA per the spec's contrast note; this step is a sanity check, not a new calculation.

- [ ] **Step 7: Interaction states**

Tab through the page with keyboard only — confirm every link/button shows the signal-colored focus ring (from the global `a:focus-visible, button:focus-visible` rule in Task 2). Hover over Work cards, buttons, and nav links — confirm hover states use the new tokens (no leftover old-token hover classes).

- [ ] **Step 8: Stop dev server, final commit**

```bash
pkill -f "next dev"
git add -A
git commit -m "chore(signal): final QA pass for Signal design system rebuild" --allow-empty
```

(`--allow-empty` in case Step 1–7 found no defects requiring code changes; if fixes were made along the way, they should already be part of this commit via `git add -A`.)
