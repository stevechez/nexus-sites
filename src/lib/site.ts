/**
 * Shared site copy and navigation data. Centralized so CTA labels and nav
 * links stay identical everywhere they appear (docs/CONVERSION_STRATEGY.md).
 */

export const SITE_NAME = "Studio";

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Process", href: "#process" },
] as const;

export const PRIMARY_CTA = {
  label: "Start a Project",
  href: "#contact",
} as const;

export const SECONDARY_CTA = {
  label: "See Our Work",
  href: "#work",
} as const;
