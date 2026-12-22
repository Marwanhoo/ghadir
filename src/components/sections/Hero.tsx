import Image from "next/image";
import type { CSSProperties } from "react";
import { MapPin, Scale } from "lucide-react";
import { Counter } from "@/components/motion/Effects";
import { ButtonLink } from "@/components/ui/Button";
import { SplitWords, countWords } from "@/components/ui/Text";
import type { Dictionary } from "@/content/en";
import { routes } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { MatterFinder } from "./MatterFinder";

const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

/**
 * Opening screen. Its entrance is pure CSS (no wait for JavaScript), and while the next section slides
 * over it the whole composition gently recedes (`sd-cover`, a compositor-driven scroll animation).
 */
export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const h = t.home.hero;
  const figure = t.home.intro.stats[0];
  const starts = h.title.map((_, i) => h.title.slice(0, i).reduce((n, line) => n + countWords(line), 0));
  const finder = t.finder;

  return (
    <section className="surface-dark relative isolate overflow-hidden">
      {/* atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(110%_85%_at_88%_8%,rgb(62_116_150/0.3),transparent_62%)] rtl:bg-[radial-gradient(110%_85%_at_12%_8%,rgb(62_116_150/0.3),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_8%_100%,rgb(205_170_109/0.12),transparent_60%)] rtl:bg-[radial-gradient(70%_55%_at_92%_100%,rgb(205_170_109/0.12),transparent_60%)]" />
        <div className="lattice absolute inset-0 opacity-[0.065] [mask-image:linear-gradient(to_bottom,black_10%,transparent_88%)]" />
      </div>

      <div className="sd-cover relative">
        <div className="container-x grid min-h-[100svh] grid-cols-1 items-center gap-x-10 gap-y-12 pb-44 pt-[calc(var(--header-h)+1.75rem)] sm:pb-36 lg:grid-cols-12 lg:pb-32">
          <div className="lg:col-span-7">
            <p className="enter t-eyebrow flex items-center gap-4" style={d(150)}>
              <span aria-hidden className="enter-line h-px w-12 shrink-0 bg-accent" style={d(150)} />
              <span>{h.eyebrow}</span>
            </p>

            <h1 className="t-display mt-7 lg:mt-9">
              {h.title.map((line, i) => (
                <span key={line} className="block">
                  <SplitWords text={line} mode="enter" delay={320} startIndex={starts[i]} />
                </span>
              ))}
            </h1>

            <p className="enter t-lead mt-8 max-w-[34rem] lg:mt-10" style={d(950)}>
              {h.lead}
            </p>

            <div className="enter mt-9 flex flex-wrap gap-3 lg:mt-11" style={d(1100)}>
              <ButtonLink href={href(locale, routes.contact)}>{t.cta.consult}</ButtonLink>
              <ButtonLink href={href(locale, routes.expertise)} variant="outline">
                {t.cta.explore}
              </ButtonLink>
            </div>
          </div>

          {/* arch window */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-[min(82%,21rem)] lg:ms-auto lg:me-4 lg:w-[min(100%,25.5rem)]">
              <div aria-hidden className="enter-fade arch absolute inset-0 translate-x-4 translate-y-4 border border-accent/45 rtl:-translate-x-4" style={d(1200)} />
              <div className="enter-arch arch relative h-full w-full bg-surface" style={d(420)}>
                <Image
                  src="/images/hero/columns-arch.webp"
                  alt=""
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 26rem, 70vw"
                  className="ken-burns object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-[#1f3d49]/30 mix-blend-multiply" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0c1b23] via-[#0c1b23]/10 to-transparent" />
              </div>

              {/* rotating seal */}
              <div
                lang="en"
                dir="ltr"
                className="enter-fade absolute -top-7 end-[-1.75rem] hidden size-[7.25rem] rounded-full bg-[var(--bg)]/85 sm:block"
                style={d(1500)}
              >
                <svg viewBox="0 0 120 120" className="size-full animate-spin-slow text-ink" aria-hidden>
                  <defs>
                    <path id="seal" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                  </defs>
                  <text fill="currentColor" fontSize="8.6" className="uppercase" style={{ fontFamily: "var(--f-sl), var(--f-sl-fb), sans-serif" }}>
                    <textPath href="#seal" textLength="282" lengthAdjust="spacing">
                      Lex Resolvo · Legal Consultancy · UAE ·
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 m-auto grid size-12 place-items-center rounded-full border border-accent/50 bg-bg text-accent">
                  <Scale aria-hidden strokeWidth={1.2} className="size-5" />
                </span>
              </div>

              {/* headline figure — counts up once the opening has played */}
              <div className="enter absolute -start-5 bottom-9 sm:-start-12" style={d(1350)}>
                <div className="animate-float rounded-2xl border border-line bg-[var(--surface)]/95 px-5 py-4 shadow-soft">
                  <p className="text-[2.6rem] leading-none text-accent">
                    <Counter value={figure.value} suffix={figure.suffix} delay={1700} afterIntro />
                  </p>
                  <p className="mt-1.5 max-w-[9.5rem] text-[0.78rem] leading-snug text-ink-soft lang-ar:text-[0.85rem]">{h.facts[0].label}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* base line: a one-sentence way into the right page */}
        <div className="enter-fade absolute inset-x-0 bottom-0 border-t border-line" style={d(1500)}>
          <div className="container-x flex items-center justify-between gap-8 py-4 lg:py-5 lg:pe-[calc(var(--gutter)+4.5rem)]">
            <MatterFinder
              label={finder.label}
              prompt={finder.prompt}
              placeholder={finder.placeholder}
              go={finder.go}
              options={finder.options.map((o) => ({ label: o.label, href: href(locale, o.path) }))}
            />
            <ul className="hidden shrink-0 items-center gap-x-5 text-[0.8rem] text-ink-soft xl:flex lang-ar:text-[0.92rem]">
              <li aria-hidden>
                <MapPin strokeWidth={1.4} className="size-4 text-accent" />
              </li>
              {h.locations.map((city, i) => (
                <li key={city} className="flex items-center gap-5">
                  {i > 0 && <span aria-hidden className="size-1 rotate-45 bg-accent/70" />}
                  {city}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
