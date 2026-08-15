import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PRIMARY_CTA } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="bg-canvas">
        <section className="py-32 lg:py-40">
          <Container className="max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
              404
            </p>
            <h1 className="mt-5 text-5xl font-semibold tracking-[-0.02em] text-ink sm:text-6xl">
              This page doesn&apos;t exist.
            </h1>
            <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-muted">
              The link might be broken, or the page may have moved. Here&apos;s
              how to get back on track.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
              <Link
                href="/"
                className="text-sm font-medium text-muted underline underline-offset-4 transition-colors hover:text-ink"
              >
                Back to homepage
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
