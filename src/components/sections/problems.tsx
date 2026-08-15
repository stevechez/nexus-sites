import { Container } from "@/components/ui/container";

export function Problems() {
  return (
    <section className="relative bg-ink py-24 text-white lg:py-32">
      <Container className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft">
          The problem
        </p>
        <div>
          <h2 className="max-w-4xl text-5xl font-medium leading-[1] tracking-[-0.04em] sm:text-6xl">
            Your website should not be working against your business.
          </h2>
          <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-3">
            <div>
              <h3 className="text-lg">Outdated presence</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">
                A website can quietly undermine trust before a conversation
                ever starts.
              </p>
            </div>
            <div>
              <h3 className="text-lg">Disconnected tools</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">
                Important work gets trapped between spreadsheets, inboxes,
                and software that was never designed together.
              </p>
            </div>
            <div>
              <h3 className="text-lg">Missed leverage</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">
                AI is useful when it removes friction—not when it is added
                as decoration.
              </p>
            </div>
          </div>
          <p className="mt-12 text-sm font-medium text-accent-soft">
            That&apos;s where we start.
          </p>
        </div>
      </Container>

      {/* Straddles the seam into Capabilities below — the one visual cue
          that this section is a hinge, not just a color change. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-1/2 justify-center"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent bg-ink text-lg leading-none text-accent">
          ↓
        </span>
      </div>
    </section>
  );
}
