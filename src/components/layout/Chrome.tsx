import { ViewTransition } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Runs before first paint: applies the saved (or system) theme and decides whether
 * this visit should play the opening logo animation (once per browser session).
 */
export const BOOT_SCRIPT = `(function(){try{var d=document.documentElement,t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("intro")){d.setAttribute("data-intro","play");sessionStorage.setItem("intro","1")}}catch(e){}})()`;

/** First-visit curtain: the scales settle into balance, then the page is revealed. Pure CSS. */
export function Intro() {
  return (
    <div className="intro tone-dark no-print" aria-hidden>
      <Logo animated className="intro__logo w-[min(64vw,21rem)]" title="" />
    </div>
  );
}

/** Wraps a page so route changes cross-fade (React view transitions). */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-leave" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function WhatsAppFab({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      style={{ "--d": 1400 } as CSSProperties}
      className="no-print enter-fade group fixed bottom-5 end-5 z-30 grid size-14 max-lg:hidden place-items-center rounded-full border border-[#cdaa6d]/40 bg-[#0c1b23] text-[#3ddc84] shadow-soft transition-transform duration-500 ease-expo hover:scale-105 sm:bottom-7 sm:end-7"
    >
      <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full border border-[#3ddc84]/60" />
      <WhatsAppIcon className="relative size-6" />
    </a>
  );
}
