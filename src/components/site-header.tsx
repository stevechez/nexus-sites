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
