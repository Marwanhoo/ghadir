import type { CSSProperties } from "react";
import { logoIds, type LogoId } from "@/content/identities";
import { cn } from "@/lib/utils";
import { LOGO_LANDMARKS, LOGO_PATHS, LOGO_VIEWBOX } from "./logo-paths";

/**
 * The six logo concepts. Each is drawn here once, in code, so it can take its colours from the current
 * identity (--logo-a / --logo-b / --logo-c), animate (see "Logo concepts" in globals.css) and stay sharp
 * at any size. An ancestor with `.lg-play` plays the animation; `.lg-hover` plays it on hover.
 */

type MarkProps = { className?: string; title?: string };

const a11y = (title?: string) => (title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const });

/** Resolve — the L of Lex becomes the tick of Resolvo, inside a closed ring. */
function ResolveMark({ className, title }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={cn("lg", className)} {...a11y(title)}>
      <path className="lg-resolve__ring" d="M32 6a26 26 0 1 1 0 52a26 26 0 1 1 0-52Z" fill="none" stroke="var(--logo-a)" strokeWidth="5.5" pathLength={100} />
      <path
        className="lg-resolve__tick"
        d="M19.5 33.5 28.5 42.5 45.5 22"
        fill="none"
        stroke="var(--logo-b)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
      />
    </svg>
  );
}

/** Gate — L and R on the two leaves of an arched door, light in the seam. */
function GateMark({ className, title }: MarkProps) {
  return (
    <svg viewBox="0 0 64 72" className={cn("lg", className)} {...a11y(title)}>
      {/* the light behind the door: it shows through the seam, and floods out when the leaves swing */}
      <path d="M24 70V9.37A24 24 0 0 1 40 9.37V70Z" fill="var(--logo-b)" />
      <g className="lg-gate__a">
        <path d="M8 70V32A24 24 0 0 1 31 8.02V70Z" fill="var(--logo-a)" />
        <path d="M17.2 33.5V54h8.6" fill="none" stroke="var(--logo-paper)" strokeWidth="4.2" />
      </g>
      <g className="lg-gate__b">
        <path d="M33 8.02A24 24 0 0 1 56 32V70H33Z" fill="var(--logo-a)" />
        <path d="M39 56.1V35.6h4.6a5.2 5.2 0 0 1 0 10.4H39M43.4 46l5.4 10.1" fill="none" stroke="var(--logo-paper)" strokeWidth="4.2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Thread — one unbroken line writes L, then R, then runs straight on. */
function ThreadMark({ className, title }: MarkProps) {
  return (
    <svg viewBox="0 0 70 64" className={cn("lg", className)} {...a11y(title)}>
      <path
        className="lg-thread__line"
        d="M11 13V49H29V13H39a9.5 9.5 0 0 1 0 19H29L46 49"
        fill="none"
        stroke="var(--logo-a)"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
      />
      <path className="lg-thread__tail" d="M46 49H63" fill="none" stroke="var(--logo-b)" strokeWidth="5.4" strokeLinecap="round" pathLength={100} />
    </svg>
  );
}

/** Equilibrium — the two O's of Resolvo as the pans of a balance. */
function EquilibriumMark({ className, title }: MarkProps) {
  const ring = { fill: "none", stroke: "var(--logo-b)", strokeWidth: 4.6 };
  const cord = { fill: "none", stroke: "var(--logo-a)", strokeWidth: 2 };
  return (
    <svg viewBox="0 0 64 64" className={cn("lg", className)} style={{ "--pan": "4px" } as CSSProperties} {...a11y(title)}>
      <path d="M32 13V55M22 55H42" fill="none" stroke="var(--logo-a)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="10" r="3.4" fill="var(--logo-a)" />
      <g className="lg-eq__beam">
        <path d="M9 17H55" fill="none" stroke="var(--logo-a)" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="lg-eq__pan--a">
        <path d="M14 17V27" {...cord} />
        <circle cx="14" cy="36.5" r="9.5" {...ring} />
      </g>
      <g className="lg-eq__pan--b">
        <path d="M50 17V27" {...cord} />
        <circle cx="50" cy="36.5" r="9.5" {...ring} />
      </g>
    </svg>
  );
}

/** Last word — an L and a full stop: the matter is closed. */
function LastWordMark({ className, title }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={cn("lg", className)} {...a11y(title)}>
      <path className="lg-last__l" d="M18 12V47H38" fill="none" stroke="var(--logo-a)" strokeWidth="8.5" pathLength={100} />
      <circle className="lg-last__dot" cx="51" cy="45.6" r="5.6" fill="var(--logo-b)" />
    </svg>
  );
}

/**
 * Meezan — the firm's current artwork (vectorised from its own files). Its long paths are defined once
 * per page by <LogoDefs/> and referenced here.
 */
export function LogoDefs() {
  return (
    <svg aria-hidden focusable="false" width="0" height="0" className="pointer-events-none absolute">
      <defs>
        <path id="lr-top" d={LOGO_PATHS.lrTop} fillRule="evenodd" />
        <path id="lr-bottom" d={LOGO_PATHS.lrBottom} fillRule="evenodd" />
        <path id="lr-scale-a" d={LOGO_PATHS.scaleL} fillRule="evenodd" />
        <path id="lr-scale-b" d={LOGO_PATHS.scaleR} fillRule="evenodd" />
        <path id="lr-beam" d={LOGO_PATHS.beam} fillRule="evenodd" />
        <path id="lr-wordmark" d={LOGO_PATHS.wordmark} fillRule="evenodd" />
      </defs>
    </svg>
  );
}

function MeezanArt({ className, title, full }: MarkProps & { full: boolean }) {
  const height = full ? LOGO_VIEWBOX.height : Math.ceil(LOGO_LANDMARKS.monogramBottom);
  return (
    <svg viewBox={`0 0 ${LOGO_VIEWBOX.width} ${height}`} className={cn("lg lg-meezan", className)} {...a11y(title)}>
      <use href="#lr-top" fill="var(--logo-a)" />
      <use href="#lr-bottom" fill="var(--logo-b)" />
      {full && (
        <>
          <g className="lg-meezan__pan--a">
            <use href="#lr-scale-a" fill="var(--logo-c)" />
          </g>
          <g className="lg-meezan__pan--b">
            <use href="#lr-scale-b" fill="var(--logo-c)" />
          </g>
        </>
      )}
      <g className="lg-meezan__beam">
        <use href="#lr-beam" fill="var(--logo-c)" />
      </g>
      {full && <use href="#lr-wordmark" fill="var(--logo-a)" />}
    </svg>
  );
}

/** The symbol alone (app icon, favicon, avatar). */
export function LogoMark({ id, className, title }: MarkProps & { id: LogoId }) {
  switch (id) {
    case "resolve":
      return <ResolveMark className={className} title={title} />;
    case "gate":
      return <GateMark className={className} title={title} />;
    case "thread":
      return <ThreadMark className={className} title={title} />;
    case "equilibrium":
      return <EquilibriumMark className={className} title={title} />;
    case "lastword":
      return <LastWordMark className={className} title={title} />;
    case "meezan":
      return <MeezanArt className={className} title={title} full={false} />;
  }
}

/** "LEX RESOLVO" with rings for the two O's of Resolvo and a beam resting above them. */
function EquilibriumWordmark() {
  return (
    <span className="wm-eq">
      <span>LEX&nbsp;</span>
      <span>RES</span>
      <span className="wm-eq__span">
        <span className="wm-eq__o lg-eq__pan--a" />
        <span>LV</span>
        <span className="wm-eq__o lg-eq__pan--b" />
        <span className="wm-eq__beam">
          <span className="lg-eq__pan--a absolute left-0 top-1/2 block h-[0.17em] w-[0.05em] bg-(--logo-a)" />
          <span className="lg-eq__pan--b absolute right-0 top-1/2 block h-[0.17em] w-[0.05em] bg-(--logo-a)" />
          <span className="lg-eq__beam absolute inset-x-[-0.12em] top-1/2 block h-[0.075em] -translate-y-1/2 rounded-full bg-(--logo-a)" />
          <span className="absolute left-1/2 top-1/2 block size-[0.19em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--logo-a)" />
        </span>
      </span>
    </span>
  );
}

/** "lex resolv" + a solid dot standing in for the final o. */
function LastWordWordmark() {
  return (
    <span className="wm-last">
      <span>lex&nbsp;resolv</span>
      <span className="wm-last__dot" />
    </span>
  );
}

type LockupProps = {
  id: LogoId;
  className?: string;
  /** show the Arabic name beside the mark instead of the Latin one (mark-based concepts only) */
  arabic?: boolean;
  /** stack the mark above the name */
  stacked?: boolean;
  title?: string;
};

/**
 * Mark + name. Sized by the font size of its container: the mark is about two lines tall.
 * Wordmark-led concepts (Equilibrium, Last word) are the name itself.
 */
export function LogoLockup({ id, className, arabic = false, stacked = false, title = "Lex Resolvo" }: LockupProps) {
  if (id === "meezan") {
    return (
      <span className={cn("inline-flex", className)} role="img" aria-label={title}>
        <MeezanArt full className="h-[3.1em] w-auto" />
      </span>
    );
  }
  if (id === "equilibrium" || id === "lastword") {
    return (
      <span className={cn("inline-flex items-center text-[1.5em]", id === "equilibrium" && "pt-[0.32em]", className)} role="img" aria-label={title}>
        {id === "equilibrium" ? <EquilibriumWordmark /> : <LastWordWordmark />}
      </span>
    );
  }
  return (
    <span className={cn("inline-flex items-center", stacked ? "flex-col gap-[0.7em]" : "gap-[0.62em]", className)} role="img" aria-label={title}>
      <LogoMark id={id} className={cn("w-auto shrink-0", stacked ? "h-[3.6em]" : "h-[2.25em]")} />
      {arabic ? (
        <span lang="ar" dir="rtl" className="wm-ar text-[1.18em]">
          ليكس ريزولفو
        </span>
      ) : (
        <span className="wm" dir="ltr">
          Lex Resolvo
        </span>
      )}
    </span>
  );
}

/**
 * The logo as it appears in the header, footer and intro: all six concepts are rendered and CSS shows
 * the one named by <html data-logo>, so switching concept in the studio never waits on JavaScript.
 * `variant="mark"` does the same with the symbol alone (app icons, avatars).
 */
export function LogoSlot({ className, variant = "lockup", markClassName }: { className?: string; variant?: "lockup" | "mark"; markClassName?: string }) {
  return (
    <span className={cn("logo-slot inline-flex", className)}>
      {logoIds.map((id) => (
        <span key={id} data-logo={id} className="items-center">
          {variant === "mark" ? <LogoMark id={id} className={markClassName} /> : <LogoLockup id={id} title={id === "resolve" ? "Lex Resolvo" : ""} />}
        </span>
      ))}
    </span>
  );
}
