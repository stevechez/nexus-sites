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
