import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * An endless ribbon. The content is rendered twice and the track slides by half its width, so the loop
 * has no seam. `duration` is the time one full pass takes, in seconds.
 */
export function Marquee({
  children,
  duration = 60,
  reverse = false,
  className,
  ltr = false,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
  /** keep the ribbon left-to-right inside an Arabic page (logos, Latin wordmarks) */
  ltr?: boolean;
}) {
  return (
    <div className={cn("marquee", className)} dir={ltr ? "ltr" : undefined} style={{ "--marquee-duration": `${duration}s` } as CSSProperties}>
      <div className={cn("marquee__track", reverse ? "animate-marquee-reverse" : "animate-marquee")}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
