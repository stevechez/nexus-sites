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
