import { ViewTransition } from "react";
import type { ReactNode } from "react";
import { LogoSlot } from "@/components/brand/Logos";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { STORAGE_IDENTITY, STORAGE_LOGO, identityIds, logoIds } from "@/content/identities";

/**
 * Runs before first paint: applies the identity direction and logo concept chosen in the studio
 * (kept in localStorage), and decides whether this visit plays the opening curtain (once per session).
 */
export const BOOT_SCRIPT = `(function(){try{var d=document.documentElement,I=${JSON.stringify(identityIds)},L=${JSON.stringify(logoIds)},i=localStorage.getItem(${JSON.stringify(STORAGE_IDENTITY)}),l=localStorage.getItem(${JSON.stringify(STORAGE_LOGO)});if(I.indexOf(i)>-1)d.setAttribute("data-identity",i);if(L.indexOf(l)>-1)d.setAttribute("data-logo",l);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("intro")){d.setAttribute("data-intro","play");sessionStorage.setItem("intro","1")}}catch(e){}})()`;

/** The opening curtain: the mark draws itself on two closed doors, a seam of light appears, the doors part. Pure CSS. */
export function Intro() {
  return (
    <div className="intro no-print" aria-hidden>
      <div className="intro__door intro__door--a" />
      <div className="intro__door intro__door--b" />
      <div className="intro__seam" />
      <div className="intro__logo">
        <LogoSlot className="text-[clamp(1.3rem,2.2vw,2.1rem)]" />
      </div>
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
      style={{ "--d": 1500 } as React.CSSProperties}
      className="no-print enter-pop group fixed bottom-6 end-6 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lift transition-transform duration-500 ease-expo hover:scale-110"
    >
      <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full border border-[#25d366]" />
      <WhatsAppIcon className="relative size-6" />
    </a>
  );
}
