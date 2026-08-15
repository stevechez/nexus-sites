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
