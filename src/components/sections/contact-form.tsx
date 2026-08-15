"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitProjectInquiry, type ProjectInquiryState } from "@/app/actions";
import { Button } from "@/components/ui/button";

const initialState: ProjectInquiryState = { status: "idle", message: "" };

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="mt-8 w-full" disabled={pending}>
      {pending ? "Sending…" : label}
    </Button>
  );
}

export function ContactForm({ ctaLabel }: { ctaLabel: string }) {
  const [state, formAction] = useActionState(submitProjectInquiry, initialState);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex min-h-[280px] flex-col justify-center rounded-2xl bg-surface p-6 text-ink sm:p-8"
      >
        <p className="text-lg font-medium">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="rounded-2xl bg-surface p-6 text-ink sm:p-8">
      <label className="block text-sm text-muted" htmlFor="email">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        placeholder="you@company.com"
        className="mt-2 w-full border-b border-line bg-transparent px-0 py-4 text-base text-ink outline-none placeholder:text-muted focus:border-signal"
      />
      <label className="mt-7 block text-sm text-muted" htmlFor="message">
        What are you trying to improve?
      </label>
      <textarea
        id="message"
        name="message"
        rows={4}
        required
        minLength={10}
        placeholder="A few sentences is plenty."
        className="mt-2 w-full resize-none border-b border-line bg-transparent px-0 py-4 text-base text-ink outline-none placeholder:text-muted focus:border-signal"
      />
      {state.status === "error" && (
        <p role="alert" className="mt-4 text-sm text-signal">
          {state.message}
        </p>
      )}
      <SubmitButton label={ctaLabel} />
    </form>
  );
}
