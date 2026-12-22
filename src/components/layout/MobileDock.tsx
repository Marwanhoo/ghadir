"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

type Props = {
  labels: { call: string; whatsapp: string; consult: string; quick: string };
  phone: string;
  whatsapp: string;
  consultHref: string;
};

/** True while the visitor is typing in a form field (the on-screen keyboard is up). */
const typing = () => {
  const el = document.activeElement;
  return el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement || (el instanceof HTMLInputElement && !["checkbox", "radio", "file", "button", "submit"].includes(el.type));
};

/**
 * Phones only: once the visitor has scrolled past the opening screen, the three ways to reach the firm
 * stay within thumb's reach. It steps aside near the footer, where the same details are printed, and
 * while a form field has the focus — there it would only sit on top of the keyboard and the form.
 */
export function MobileDock({ labels, phone, whatsapp, consultHref }: Props) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 640;
      setShow(y > 560 && !nearEnd && !typing());
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("focusin", schedule);
    document.addEventListener("focusout", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("focusin", schedule);
      document.removeEventListener("focusout", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const round =
    "grid size-12 shrink-0 place-items-center rounded-full border border-white/15 text-[#f3eee4] transition-colors active:bg-white/10";

  return (
    <nav
      aria-label={labels.quick}
      aria-hidden={!show}
      className={cn(
        "no-print fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 ease-expo lg:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[130%] opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-md items-center gap-2 rounded-full border border-[#cdaa6d]/35 bg-[#0c1b23] p-1.5 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.65)]">
        <a href={`tel:${phone}`} aria-label={labels.call} tabIndex={show ? 0 : -1} className={round}>
          <Phone aria-hidden strokeWidth={1.5} className="size-[1.15rem]" />
        </a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label={labels.whatsapp} tabIndex={show ? 0 : -1} className={cn(round, "text-[#3ddc84]")}>
          <WhatsAppIcon className="size-[1.3rem]" />
        </a>
        <Link
          href={consultHref}
          tabIndex={show ? 0 : -1}
          className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2.5 rounded-full bg-[#cdaa6d] px-5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#0c1b23] lang-ar:text-[0.95rem]"
        >
          <span className="truncate">{labels.consult}</span>
          <ArrowUpRight aria-hidden strokeWidth={1.7} className="size-4 shrink-0 rtl:-scale-x-100" />
        </Link>
      </div>
    </nav>
  );
}
