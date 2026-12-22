import { LOGO_LANDMARKS, LOGO_PATHS, LOGO_VIEWBOX } from "./logo-paths";

type Props = {
  className?: string;
  title?: string;
  /** "full" = official lock-up with wordmark · "mark" = LR monogram and beam only */
  variant?: "full" | "mark";
  /** Adds the classes the first-visit intro animates (beam settles into balance). */
  animated?: boolean;
};

/**
 * The logo artwork, defined once per page. Every <Logo> below references these shapes with <use>,
 * so the (fairly long) vector paths are not repeated in the HTML for the header, footer and intro.
 * Fills are CSS variables and resolve where the logo is used: light, dark or inverted surface.
 */
export function LogoDefs() {
  return (
    <svg aria-hidden focusable="false" width="0" height="0" className="pointer-events-none absolute">
      {/* fill-rule sits on each shape: a <use> copy inherits from where it is used, not from here */}
      <defs>
        <g id="lr-letters">
          <path d={LOGO_PATHS.lrTop} fill="var(--logo-ink)" fillRule="evenodd" />
          <path d={LOGO_PATHS.lrBottom} fill="var(--logo-steel)" fillRule="evenodd" />
        </g>
        <path id="lr-scale-l" d={LOGO_PATHS.scaleL} fill="var(--logo-gray)" fillRule="evenodd" />
        <path id="lr-scale-r" d={LOGO_PATHS.scaleR} fill="var(--logo-gray)" fillRule="evenodd" />
        <path id="lr-beam" d={LOGO_PATHS.beam} fill="var(--logo-gray)" fillRule="evenodd" />
        <path id="lr-wordmark" d={LOGO_PATHS.wordmark} fill="var(--logo-ink)" fillRule="evenodd" />
      </defs>
    </svg>
  );
}

/** The official Lex Resolvo logo, vectorised from the firm's own artwork. Requires <LogoDefs /> on the page. */
export function Logo({ className, title = "Lex Resolvo", variant = "full", animated = false }: Props) {
  const { width, height } = LOGO_VIEWBOX;
  const h = variant === "mark" ? Math.ceil(LOGO_LANDMARKS.monogramBottom) : height;
  const a = (name: string) => (animated ? name : undefined);
  return (
    <svg
      viewBox={`0 0 ${width} ${h}`}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className={a("intro__fade")}>
        <use href="#lr-letters" />
      </g>
      {variant === "full" && (
        <>
          <g className={a("intro__pan-l")}>
            <use href="#lr-scale-l" />
          </g>
          <g className={a("intro__pan-r")}>
            <use href="#lr-scale-r" />
          </g>
        </>
      )}
      <g className={a("intro__beam")}>
        <use href="#lr-beam" />
      </g>
      {variant === "full" && (
        <g className={a("intro__fade")}>
          <use href="#lr-wordmark" />
        </g>
      )}
    </svg>
  );
}

/** The wordmark alone, cropped tight — used oversized as a footer flourish. */
export function Wordmark({ className }: { className?: string }) {
  const top = LOGO_LANDMARKS.wordmarkTop - 3;
  const h = LOGO_LANDMARKS.wordmarkBottom - LOGO_LANDMARKS.wordmarkTop + 6;
  return (
    <svg aria-hidden viewBox={`0 ${top} ${LOGO_VIEWBOX.width} ${h}`} className={className}>
      <use href="#lr-wordmark" />
    </svg>
  );
}
