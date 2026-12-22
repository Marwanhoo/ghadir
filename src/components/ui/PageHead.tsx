import type { CSSProperties, ReactNode } from "react";
import type { PhotoId } from "@/content/photos";
import { cn } from "@/lib/utils";
import { Photo } from "./Photo";
import { SplitWords } from "./Text";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  /** picture shown in the arch beside the title; without one the head is centred */
  photo?: PhotoId;
  /** buttons or chips under the lead */
  children?: ReactNode;
  /** something small that sits on the arch (a glyph tile, a badge) */
  badge?: ReactNode;
  className?: string;
};

/** The opening of every inner page: label, headline that rises word by word, lead, and an arched picture. */
export function PageHead({ eyebrow, title, lead, photo, children, badge, className }: Props) {
  const d = (ms: number) => ({ "--d": ms }) as CSSProperties;
  if (!photo) {
    return (
      <header className={cn("relative overflow-clip pb-16 pt-[calc(var(--header-h)+4.5rem)]", className)}>
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_70%_at_50%_30%,#000,transparent)]" />
        <div className="container-x relative flex flex-col items-center text-center">
          <p className="enter t-eyebrow flex items-center gap-3" style={d(80)}>
            <span aria-hidden className="h-[2px] w-7 rounded-full bg-accent" />
            {eyebrow}
            <span aria-hidden className="h-[2px] w-7 rounded-full bg-accent" />
          </p>
          <h1 className="t-h1 mt-6 max-w-[18ch] text-ink">
            <SplitWords text={title} mode="enter" delay={160} />
          </h1>
          {lead && (
            <p className="enter t-lead mt-7 max-w-2xl" style={d(560)}>
              {lead}
            </p>
          )}
          {children && (
            <div className="enter mt-9 flex flex-wrap items-center justify-center gap-3" style={d(700)}>
              {children}
            </div>
          )}
        </div>
      </header>
    );
  }
  return (
    <header className={cn("relative overflow-clip pt-[calc(var(--header-h)+3.5rem)]", className)}>
      <div aria-hidden className="pointer-events-none absolute -start-[14%] -top-[30%] size-[56vw] rounded-full bg-[radial-gradient(closest-side,var(--tint),transparent)]" />
      <div className="container-x relative grid grid-cols-12 items-end gap-10">
        <div className="col-span-7 pb-20">
          <p className="enter t-eyebrow flex items-center gap-3" style={d(80)}>
            <span aria-hidden className="h-[2px] w-7 rounded-full bg-accent" />
            {eyebrow}
          </p>
          <h1 className="t-h1 mt-6 max-w-[15ch] text-ink">
            <SplitWords text={title} mode="enter" delay={160} />
          </h1>
          {lead && (
            <p className="enter t-lead mt-7 max-w-xl" style={d(560)}>
              {lead}
            </p>
          )}
          {children && (
            <div className="enter mt-9 flex flex-wrap items-center gap-3" style={d(700)}>
              {children}
            </div>
          )}
        </div>
        <div className="relative col-span-5 flex items-end justify-end gap-4">
          {/* two plain arches step up to the picture, like the arcade on the home page */}
          <span aria-hidden className="enter-arch mb-0 block h-40 w-[16%] rounded-t-full bg-b3" style={d(520)} />
          <span aria-hidden className="enter-arch block h-64 w-[19%] rounded-t-full bg-b2" style={d(420)} />
          <div className="enter-arch relative w-[58%]" style={d(300)}>
            <div className="relative aspect-[4/5.4] overflow-hidden rounded-t-full shadow-lift">
              <Photo id={photo} sizes="32vw" priority className="absolute inset-0" imgClassName="ken-burns" />
            </div>
            {badge && <div className="absolute -start-9 bottom-10">{badge}</div>}
          </div>
        </div>
      </div>
    </header>
  );
}
