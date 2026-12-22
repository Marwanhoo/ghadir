import type { SVGProps } from "react";
import type { DeptGlyph as GlyphId } from "@/content/departments";
import { cn } from "@/lib/utils";

type P = SVGProps<SVGSVGElement>;

export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.53 4.6c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23a7.4 7.4 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43h-.47Z" />
    </svg>
  );
}

export function LinkedInIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.06 3.78-2.06 4.04 0 4.84 2.66 4.84 6.12V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.66 0-1.92 1.3-1.92 2.64V21h-4V9.75h.08Z" />
    </svg>
  );
}

export function InstagramIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.6h2.56l.38-2.97H13.5V8.54c0-.86.24-1.45 1.47-1.45h1.57V4.43A21 21 0 0 0 14.25 4.3c-2.27 0-3.82 1.38-3.82 3.93v2.2H7.86v2.97h2.57V21h3.07Z" />
    </svg>
  );
}

/**
 * Department glyphs: each is a small composition of the identity's building blocks — circles, arches and
 * squares in its four block colours. The parts carry `g-*` classes and shift when a `.glyph-host`
 * ancestor is hovered (see globals.css).
 */
export function DeptGlyph({ name, className }: { name: GlyphId; className?: string }) {
  const b1 = "var(--g1, var(--c-b1))";
  const b2 = "var(--g2, var(--c-b2))";
  const b3 = "var(--g3, var(--c-b3))";
  const b4 = "var(--g4, var(--c-b4))";
  const common = { viewBox: "0 0 64 64", className: cn("glyph", className), "aria-hidden": true as const };
  switch (name) {
    // an arched door with the sun rising behind it
    case "gate":
      return (
        <svg {...common}>
          <circle className="g-up" cx="43" cy="24" r="13" fill={b3} />
          <path d="M10 58V31a15 15 0 0 1 30 0v27Z" fill={b1} />
          <rect className="g-right" x="40" y="46" width="16" height="12" fill={b2} />
        </svg>
      );
    // two parties, one overlap
    case "venn":
      return (
        <svg {...common}>
          <circle className="g-left" cx="24" cy="32" r="17" fill={b1} />
          <circle className="g-right" cx="40" cy="32" r="17" fill={b2} opacity="0.88" />
          <circle cx="32" cy="32" r="5" fill={b3} />
        </svg>
      );
    // a level beam on a pivot
    case "balance":
      return (
        <svg {...common}>
          <path d="M32 30l11 26H21Z" fill={b1} />
          <g className="g-tilt">
            <rect x="6" y="24" width="52" height="6" rx="3" fill={b2} />
            <circle cx="13" cy="15" r="8" fill={b3} />
            <circle cx="51" cy="15" r="8" fill={b4} />
          </g>
        </svg>
      );
    // two people, shoulder to shoulder
    case "people":
      return (
        <svg {...common}>
          <g className="g-left">
            <circle cx="22" cy="20" r="9" fill={b2} />
            <path d="M6 58V48a16 16 0 0 1 32 0v10Z" fill={b2} />
          </g>
          <g className="g-right">
            <circle cx="44" cy="24" r="8" fill={b1} />
            <path d="M30 58v-8a14 14 0 0 1 28 0v8Z" fill={b1} />
          </g>
          <circle className="g-grow" cx="52" cy="11" r="4" fill={b3} />
        </svg>
      );
    // towers of different heights
    case "skyline":
      return (
        <svg {...common}>
          <rect className="g-up" x="8" y="26" width="14" height="32" fill={b2} />
          <path d="M25 58V20a8 8 0 0 1 16 0v38Z" fill={b1} />
          <rect className="g-down" x="44" y="34" width="13" height="24" fill={b4} />
          <circle className="g-grow" cx="50" cy="16" r="6" fill={b3} />
        </svg>
      );
    // a rising column of coins
    case "coins":
      return (
        <svg {...common}>
          <rect x="8" y="40" width="12" height="18" fill={b4} />
          <rect className="g-up" x="24" y="28" width="12" height="30" fill={b2} />
          <rect className="g-up" x="40" y="16" width="12" height="42" fill={b1} />
          <circle className="g-spin" cx="16" cy="22" r="10" fill={b3} />
          <rect x="13.5" y="16" width="5" height="12" fill={b1} className="g-spin" />
        </svg>
      );
    // connected points
    case "nodes":
      return (
        <svg {...common}>
          <path d="M18 44 32 18 48 42Z" fill="none" stroke={b1} strokeWidth="3" />
          <circle className="g-grow" cx="32" cy="18" r="9" fill={b2} />
          <circle className="g-grow" cx="17" cy="45" r="9" fill={b1} />
          <rect className="g-spin" x="40" y="34" width="16" height="16" fill={b3} />
        </svg>
      );
    // a shield with a tick
    case "shield":
      return (
        <svg {...common}>
          <path d="M10 8h44v24a22 22 0 0 1-44 0Z" fill={b1} />
          <path className="g-grow" d="M22 28l8 8 13-15" fill="none" stroke={b3} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle className="g-right" cx="50" cy="54" r="5" fill={b2} />
        </svg>
      );
  }
}
