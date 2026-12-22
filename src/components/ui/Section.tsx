import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CoverUnder } from "@/components/motion/StickyLayer";
import { Eyebrow, SplitWords } from "@/components/ui/Text";
import { href, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

type HeadingProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  as?: "h1" | "h2" | "h3";
  size?: "h1" | "h2" | "h3";
  align?: "start" | "center";
  className?: string;
  children?: ReactNode;
};

/** Eyebrow + headline (words rise in on scroll) + optional lead. */
export function SectionHeading({ eyebrow, title, lead, as = "h2", size = "h2", align = "start", className, children }: HeadingProps) {
  const center = align === "center";
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal>
          <Eyebrow className={center ? "justify-center" : undefined} line={!center}>
            {eyebrow}
          </Eyebrow>
        </Reveal>
      )}
      <Reveal as={as} variant="words" className={cn(size === "h1" ? "t-h1" : size === "h3" ? "t-h3" : "t-h2", eyebrow && "mt-5 lg:mt-6")}>
        <SplitWords text={title} />
      </Reveal>
      {lead && (
        <Reveal as="p" delay={120} className={cn("t-lead mt-5 max-w-2xl lg:mt-7", center && "mx-auto")}>
          {lead}
        </Reveal>
      )}
      {children}
    </div>
  );
}

export type Crumb = { label: string; path?: string };

type HeroProps = {
  locale: Locale;
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  /** optional photograph, shown as a soft duotone backdrop */
  image?: string;
  children?: ReactNode;
  /** small element pinned to the end side (e.g. a figure or an index number) */
  aside?: ReactNode;
};

/** Dark opening band used by every inner page. Entrance is CSS-driven (no hydration wait). */
export function PageHero({ locale, eyebrow, title, lead, crumbs, image, children, aside }: HeroProps) {
  return (
    <CoverUnder>
    <section className="surface-dark relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {image && (
          <>
            <Image src={image} alt="" fill preload fetchPriority="high" sizes="100vw" className="ken-burns object-cover opacity-60 grayscale-[30%]" />
            <div className="absolute inset-0 bg-[#0c1b23]/45 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)] via-[var(--bg)]/80 to-[var(--bg)]/15 rtl:bg-gradient-to-l" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-[var(--bg)]/55" />
          </>
        )}
        <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_90%_0%,rgb(62_116_150/0.26),transparent_60%)] rtl:bg-[radial-gradient(90%_80%_at_10%_0%,rgb(62_116_150/0.26),transparent_60%)]" />
        <div className="lattice absolute inset-0 opacity-[0.06] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      </div>

      <div className="sd-cover container-x pb-14 pt-[calc(var(--header-h)+3.25rem)] lg:pb-24 lg:pt-[calc(var(--header-h)+6rem)]">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="enter mb-9 lg:mb-12" style={d(60)}>
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] text-muted lang-ar:text-[0.88rem]">
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden className="size-1 rotate-45 bg-accent/70" />}
                  {crumb.path ? (
                    <Link href={href(locale, crumb.path)} className="transition-colors hover:text-ink">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink-soft">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <p className="enter t-eyebrow flex items-center gap-4" style={d(120)}>
              <span aria-hidden className="enter-line h-px w-12 shrink-0 bg-accent" style={d(120)} />
              <span>{eyebrow}</span>
            </p>
            <h1 className="t-h1 mt-6 lg:mt-8">
              <SplitWords text={title} mode="enter" delay={260} />
            </h1>
            {lead && (
              <p className="enter t-lead mt-7 max-w-2xl lg:mt-9" style={d(700)}>
                {lead}
              </p>
            )}
            {children && (
              <div className="enter mt-9 flex flex-wrap gap-3" style={d(850)}>
                {children}
              </div>
            )}
          </div>
          {aside && (
            <div className="enter shrink-0" style={d(900)}>
              {aside}
            </div>
          )}
        </div>
      </div>
      <div aria-hidden className="hairline absolute inset-x-0 bottom-0" />
    </section>
    </CoverUnder>
  );
}

/**
 * Everything that follows a <PageHero>: one opaque sheet that slides up over the pinned hero.
 * (`overflow: clip` rounds the corners without disturbing sticky elements inside.)
 */
export function PageBody({ children }: { children: ReactNode }) {
  return <div className="sheet sheet--flush overflow-clip bg-bg">{children}</div>;
}

/**
 * Infinite logo / text ribbon. Duplicates its content once; direction follows the page (RTL aware).
 * `bare` drops the edge fade, for ribbons whose parent provides the mask.
 */
export function Marquee({
  children,
  reverse = false,
  duration = 60,
  bare = false,
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  bare?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("marquee", bare && "marquee--bare", className)}>
      <div
        className={cn("marquee__track", reverse ? "animate-marquee-reverse" : "animate-marquee")}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
