import { Container } from "@/components/ui/container";

export function About() {
  return (
    <section className="border-t border-line py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          The studio
        </p>
        <div>
          <h2 className="max-w-4xl text-5xl font-medium leading-[1] tracking-[-0.04em] sm:text-6xl">
            30 years building software. Now building what businesses
            actually need.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-stone">
            A senior, hands-on approach to digital work: understand the
            business first, then use design and technology to make the
            important parts simpler, faster, and more effective.
          </p>
        </div>
      </Container>
    </section>
  );
}
