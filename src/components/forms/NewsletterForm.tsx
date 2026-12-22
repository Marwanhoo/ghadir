"use client";

import { useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { useFormSubmit } from "@/lib/forms";
import { EMAIL_RE } from "@/lib/validation";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  labels: { placeholder: string; subscribe: string; success: string; invalid: string; error: string };
};

export function NewsletterForm({ locale, labels }: Props) {
  const { status, submit } = useFormSubmit("newsletter", locale);
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    if (!EMAIL_RE.test(email)) {
      setError(labels.invalid);
      return;
    }
    setError("");
    await submit(data);
  }

  if (status === "success") {
    return (
      <p role="status" className="flex items-center gap-3 border-b border-accent py-3.5 text-[0.95rem] text-ink">
        <Check aria-hidden className="size-4 text-accent" />
        {labels.success}
      </p>
    );
  }

  const message = error || (status === "error" ? labels.error : "");

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="group flex items-center gap-3 border-b border-line-strong transition-colors duration-300 focus-within:border-accent">
        <label htmlFor="newsletter-email" className="sr-only">
          {labels.placeholder}
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={labels.placeholder}
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? "newsletter-error" : undefined}
          className="min-w-0 flex-1 bg-transparent py-3.5 text-[0.95rem] text-ink placeholder:text-muted focus:outline-none"
        />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={status === "sending"}
          aria-label={labels.subscribe}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent disabled:opacity-60"
        >
          {status === "sending" ? (
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
          ) : (
            <ArrowRight aria-hidden strokeWidth={1.6} className="size-4 rtl:-scale-x-100" />
          )}
        </button>
      </div>
      {message && (
        <p id="newsletter-error" role="alert" className="mt-2 text-[0.8rem] text-[#e08a72]">
          {message}
        </p>
      )}
    </form>
  );
}
