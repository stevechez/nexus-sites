import { Container } from "@/components/ui/container";

export function Problems() {
  return (
    <section className="relative bg-surface py-24 lg:py-32">
      <Container className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
          The problem
        </p>
        <div>
          <h2 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
            Your website should not be working against your business.
          </h2>
          <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
            <div>
              <h3 className="text-lg text-ink">Outdated presence</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                A website can quietly undermine trust before a conversation
                ever starts.
              </p>
            </div>
            <div>
              <h3 className="text-lg text-ink">Disconnected tools</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Important work gets trapped between spreadsheets, inboxes,
                and software that was never designed together.
              </p>
            </div>
            <div>
              <h3 className="text-lg text-ink">Missed leverage</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                AI is useful when it removes friction—not when it is added
                as decoration.
              </p>
            </div>
          </div>
          <p className="mt-12 text-sm font-medium text-signal">
            That&apos;s where we start.
          </p>
        </div>
      </Container>

      {/* Straddles the seam into Capabilities below — a real orientation
          device (marks the pain -> solution pivot), not decoration. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-1/2 justify-center"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-signal bg-surface text-lg leading-none text-signal">
          ↓
        </span>
      </div>
    </section>
  );
}
