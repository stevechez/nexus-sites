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
