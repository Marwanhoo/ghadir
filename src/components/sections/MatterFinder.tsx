"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  prompt: string;
  placeholder: string;
  go: string;
  options: { label: string; href: string }[];
};

/**
 * "I need help with …" — a one-line way into the right page. The control is a real <select> stretched
 * invisibly over the sentence, so phones get their native picker and keyboards work as expected.
 */
export function MatterFinder({ label, prompt, placeholder, go, options }: Props) {
  const router = useRouter();
  const id = useId();
  const [href, setHref] = useState("");
  const chosen = options.find((o) => o.href === href);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (href) router.push(href);
      }}
      className="flex w-full max-w-[44rem] flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-5"
    >
      <label htmlFor={id} className="t-label shrink-0 text-accent-ink">
        {label}
      </label>
      <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line-strong bg-surface/70 p-1.5 ps-5 transition-colors duration-300 focus-within:border-accent hover:border-accent/70">
        <span className="shrink-0 text-[0.92rem] text-ink-soft lang-ar:text-[1rem]">{prompt}</span>
        <span className="relative flex min-w-0 flex-1 items-center gap-2">
          <span className={cn("truncate border-b border-dashed pb-0.5 text-[0.95rem] lang-ar:text-[1.02rem]", chosen ? "border-accent text-ink" : "border-line-strong text-muted")}>
            {chosen?.label ?? placeholder}
          </span>
          <ChevronDown aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-accent" />
          <select
            id={id}
            value={href}
            onChange={(e) => setHref(e.target.value)}
            className="absolute inset-0 size-full cursor-pointer appearance-none opacity-0"
          >
            <option value="">{placeholder}</option>
            {options.map((o) => (
              <option key={o.href} value={o.href}>
                {o.label}
              </option>
            ))}
          </select>
        </span>
        <button
          type="submit"
          disabled={!href}
          aria-label={go}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-[opacity,transform] duration-300 enabled:hover:scale-105 disabled:opacity-40"
        >
          <ArrowRight aria-hidden strokeWidth={1.7} className="size-4 rtl:-scale-x-100" />
        </button>
      </div>
    </form>
  );
}
