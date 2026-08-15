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
