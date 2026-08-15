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
