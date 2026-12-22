import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Counter, TextScrub } from "@/components/motion/Effects";
import { HorizontalScroll } from "@/components/motion/HorizontalScroll";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxFrame } from "@/components/motion/Scroll";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { StarMark, WhatsAppIcon } from "@/components/ui/Icons";
import { Marquee, SectionHeading } from "@/components/ui/Section";
import { Eyebrow, SplitWords } from "@/components/ui/Text";
import type { Dictionary } from "@/content/en";
import { MAP_PINS, MAP_SIZE } from "@/content/map-data";
import { getJurisdictions } from "@/content/network";
import { authorities, banks, type Partner } from "@/content/partners";
import { getPracticeAreas } from "@/content/practice";
import { networkHref, practiceHref, routes, site, whatsappLink } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { cn, formatDate, pad2 } from "@/lib/utils";
import { Accordion, Journey, ReviewsRail } from "./Interactive";
import { NetworkExplorer } from "./NetworkExplorer";
import { PracticeIndex } from "./PracticeIndex";

type P = { locale: Locale; t: Dictionary };

/* ---------------------------- intro + stats ---------------------------- */

export function IntroSection({ locale, t }: P) {
  const c = t.home.intro;
  return (
    <section id="intro" className="sheet sheet--flush overflow-clip bg-bg py-24 lg:py-40">
      <div className="container-x grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Reveal>
            <Eyebrow>{c.eyebrow}</Eyebrow>
          </Reveal>
        </div>
        <div className="lg:col-span-9">
          <TextScrub text={c.statement} className="t-h2 text-ink" />
          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-9">
            <Reveal as="p" className="t-lead lg:col-span-6">
              {c.body}
            </Reveal>
            <Reveal delay={120} className="lg:col-span-3 lg:justify-self-end lg:self-end">
              <TextLink href={href(locale, routes.about)}>{t.cta.ourStory}</TextLink>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="container-x mt-20 lg:mt-28">
        <Reveal variant="line" className="h-px bg-line-strong" />
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {c.stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 110}
              className={cn("flex flex-col gap-3 py-8 pe-6 lg:py-10", i > 0 && "lg:border-s lg:border-line lg:ps-8", i % 2 === 1 && "border-s border-line ps-6 lg:ps-8", i > 1 && "border-t border-line lg:border-t-0")}
            >
              <dd className="order-1 text-[clamp(3rem,2rem+4.2vw,5.5rem)] leading-none text-ink">
                <Counter value={stat.value} suffix={stat.suffix} delay={150 + i * 160} />
              </dd>
              <dt className="order-2 max-w-[13rem] text-[0.9rem] leading-snug text-muted lang-ar:text-[0.98rem]">{stat.label}</dt>
            </Reveal>
          ))}
        </dl>
        <Reveal variant="line" className="h-px bg-line-strong" />
      </div>

      <WordsBand lexicon={t.band.lexicon} values={t.band.values} />
    </section>
  );
}

/* ---------------------------- word band ---------------------------- */

/** Repeats a short list so one copy of a ribbon is always wider than the widest screen. */
const repeat = (words: string[], times: number) => Array.from({ length: times }, () => words).flat();

/**
 * One moving line of words. `pace` is seconds per character: the loop time follows the amount of text, so
 * a ribbon travels at the same speed whatever words (or language) it carries.
 */
function Ribbon({ words, tone, reverse, pace, drift }: { words: string[]; tone: "ink" | "accent"; reverse?: boolean; pace: number; drift: string }) {
  const length = words.reduce((sum, word) => sum + word.length + 5, 0); // + the separator after each word
  return (
    // wider than the screen on both sides, so the scroll-linked lean never uncovers an edge
    <div className="sd-drift mx-[-8vw]" style={{ "--sd-x": drift } as CSSProperties}>
      <Marquee bare reverse={reverse} duration={Math.round(length * pace)}>
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="flex shrink-0 items-center">
            <span className={tone === "ink" ? "text-ink" : "accent-word"}>{word}</span>
            <StarMark className={cn("mx-[0.62em] size-[0.3em] shrink-0", tone === "ink" ? "text-accent" : "text-ink opacity-30")} />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/**
 * Two ribbons of the firm's vocabulary — what it does, and how it works — gliding in opposite directions.
 * They travel on their own (the CSS marquee) and lean a little further as the page scrolls (`sd-drift`);
 * both run on the compositor. Decorative: the same words appear in the copy around it.
 */
export function WordsBand({ lexicon, values }: { lexicon: string[]; values: string[] }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none mt-20 select-none overflow-clip whitespace-nowrap font-display text-[clamp(2.3rem,1.45rem+3.9vw,5.25rem)] font-medium leading-[1.32] [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] lg:mt-28 lang-ar:font-semibold lang-ar:leading-[1.62]"
    >
      <Ribbon words={repeat(lexicon, 2)} tone="ink" pace={0.42} drift="5vw" />
      <Ribbon words={repeat(values, 3)} tone="accent" reverse pace={0.5} drift="-5vw" />
    </div>
  );
}

/* ---------------------------- practice areas ---------------------------- */

export function PracticeSection({ locale, t }: P) {
  const c = t.home.practice;
  const rows = getPracticeAreas(locale).map((a) => ({
    slug: a.slug,
    title: a.title,
    short: a.short,
    image: a.image,
    icon: a.icon,
    href: href(locale, practiceHref(a.slug)),
  }));
  return (
    <section className="bg-sunken py-24 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
          <Reveal delay={150} className="shrink-0">
            <ButtonLink href={href(locale, routes.expertise)} variant="solid">
              {t.cta.allAreas}
            </ButtonLink>
          </Reveal>
        </div>
        <div className="mt-14 lg:mt-20">
          <PracticeIndex rows={rows} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- why (pinned horizontal scroll) ---------------------------- */

export function WhySection({ locale, t }: P) {
  const c = t.home.why;
  return (
    <section className="surface-dark sheet overflow-clip py-24 lg:py-0">
      <div aria-hidden className="lattice pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="container-x relative mb-10 lg:hidden">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      </div>
      <HorizontalScroll rtl={locale === "ar"}>
        <div className="hidden snap-start flex-col justify-center lg:flex lg:w-[34vw] lg:min-w-[26rem] lg:pe-10">
          <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
        </div>
        {c.items.map((item, i) => (
          <Reveal
            as="article"
            key={item.title}
            delay={(i % 2) * 90}
            className="group relative flex min-h-[19rem] w-[78vw] max-w-[22rem] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.25rem] border border-line bg-surface p-7 transition-colors duration-500 hover:border-accent/60 lg:h-[26rem] lg:w-[23rem] lg:max-w-none lg:p-9"
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-[0_50%] scale-x-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-x-100 rtl:origin-[100%_50%]" />
            <div className="flex items-start justify-between">
              <span className="t-num text-[3.25rem] leading-none text-accent/90 lg:text-[4.25rem]">{pad2(i + 1)}</span>
              <StarMark className="size-6 text-accent/50 transition-transform duration-[1.2s] ease-expo group-hover:rotate-90" />
            </div>
            <div className="mt-10">
              <h3 className="t-h4 text-ink">{item.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{item.body}</p>
            </div>
          </Reveal>
        ))}
        <div aria-hidden className="hidden w-[4vw] shrink-0 lg:block" />
      </HorizontalScroll>
    </section>
  );
}

/* ---------------------------- business setup journey ---------------------------- */

export function SetupSection({ locale, t, withPlannerCard = true, sheet = false }: P & { withPlannerCard?: boolean; sheet?: boolean }) {
  const c = t.home.setup;
  return (
    <section className={cn("bg-bg py-24 lg:py-36", sheet && "sheet")}>
      <div className="container-x grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
            {withPlannerCard && (
              <Reveal delay={200} className="relative mt-10 overflow-hidden rounded-[1.25rem] border border-line bg-surface p-7 shadow-soft lg:mt-12 lg:p-9">
                <span aria-hidden className="lattice absolute -end-10 -top-10 size-40 opacity-[0.16] [mask-image:radial-gradient(closest-side,black,transparent)]" />
                <h3 className="t-h4 relative text-ink">{c.plannerTitle}</h3>
                <p className="relative mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{c.plannerBody}</p>
                <ButtonLink href={href(locale, `${routes.setup}#planner`)} className="relative mt-7">
                  {t.cta.startPlanner}
                </ButtonLink>
              </Reveal>
            )}
          </div>
        </div>
        <div className="lg:col-span-7">
          <Journey steps={t.setupSteps} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- founder ---------------------------- */

export function FounderSection({ locale, t }: P) {
  const c = t.home.founder;
  const f = t.team.founder;
  return (
    <section className="bg-sunken py-24 lg:py-36">
      <div className="container-x grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="relative mx-auto w-[min(100%,24rem)] lg:col-span-5 lg:mx-0">
          <div aria-hidden className="arch absolute inset-0 -translate-x-4 translate-y-4 border border-accent/50 rtl:translate-x-4" />
          <Reveal variant="arch" className="arch relative aspect-[4/5] bg-[#0c1b23]">
            <ParallaxFrame className="absolute inset-0" travel={7}>
              <Image src="/images/hero/columns-soft.webp" alt="" fill sizes="(min-width: 1024px) 24rem, 80vw" className="object-cover" />
            </ParallaxFrame>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0c1b23] via-[#0c1b23]/45 to-[#0c1b23]/10" />
            <div className="tone-dark absolute inset-x-0 bottom-0 flex items-center gap-4 p-7">
              <Image
                src="/images/team/mustafa-mahmoud.webp"
                alt={f.name}
                width={76}
                height={76}
                className="size-[4.75rem] shrink-0 rounded-full border border-accent/60 object-cover"
              />
              <div>
                <p className="font-display text-[1.5rem] leading-tight text-ink lang-ar:font-semibold">{f.name}</p>
                <p className="t-label mt-1.5 text-accent">{f.role}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.body} />
          <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-line-strong pt-8 sm:grid-cols-3 lg:mt-12">
            {c.points.map((point, i) => (
              <Reveal key={point.label} delay={i * 110}>
                <dd className="t-num text-[2.1rem] leading-none text-ink" dir="ltr">
                  {point.count > 0 ? <Counter value={point.count} suffix={point.suffix} delay={200} /> : point.value}
                </dd>
                <dt className="mt-3 text-[0.88rem] leading-snug text-muted lang-ar:text-[0.95rem]">{point.label}</dt>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={200} className="mt-10">
            <TextLink href={href(locale, routes.team)}>{t.cta.viewProfile}</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- reviews ---------------------------- */

export function ReviewsSection({ locale, t }: P) {
  const c = t.home.reviews;
  const reviews = t.reviews.map((r) => ({ ...r, date: formatDate(locale, r.date) }));
  return (
    <section className="overflow-hidden py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} />
        <div className="mt-12 lg:mt-16">
          <ReviewsRail reviews={reviews} labels={{ previous: t.cta.previous, next: t.cta.next, client: t.reviewsMeta.client }} />
        </div>
        <Reveal as="p" className="mt-8 text-[0.8rem] text-muted">
          {t.reviewsMeta.verbatim}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- international network ---------------------------- */

export function NetworkSection({ locale, t, heading = true }: P & { heading?: boolean }) {
  const c = t.home.network;
  const items = getJurisdictions(locale).map((j) => ({
    slug: j.slug,
    name: j.name,
    short: j.short,
    lead: j.lead,
    hq: j.hq,
    image: j.image,
    href: href(locale, networkHref(j.slug)),
  }));
  return (
    <section className="surface-dark sheet overflow-hidden py-24 lg:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_75%_45%,rgb(62_116_150/0.22),transparent_65%)]" />
      <div className="container-x relative">
        {heading && <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />}
        <div className={heading ? "mt-12 lg:mt-16" : undefined}>
          <NetworkExplorer items={items} pins={MAP_PINS} size={MAP_SIZE} labels={{ hq: c.hq, affiliate: c.affiliate, view: t.cta.view }} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- partners ---------------------------- */

function LogoTile({ partner, dir }: { partner: Partner; dir: "partners" | "banks" }) {
  return (
    <li className="group mx-2.5 grid h-[5.5rem] w-[10.5rem] shrink-0 place-items-center rounded-xl border border-line bg-tile px-5 transition-[border-color,transform] duration-500 ease-expo hover:-translate-y-1 hover:border-accent">
      <Image
        src={`/images/${dir}/${partner.slug}.webp`}
        alt={partner.name}
        width={150}
        height={dir === "banks" ? 40 : 90}
        className="max-h-14 w-auto object-contain transition-transform duration-500 ease-expo group-hover:scale-105"
      />
    </li>
  );
}

export function PartnersSection({ t, compact = false }: { t: Dictionary; compact?: boolean }) {
  const c = t.home.partners;
  const half = Math.ceil(authorities.length / 2);
  return (
    <section className={cn("overflow-hidden", compact ? "py-20 lg:py-28" : "sheet bg-bg py-24 lg:py-36")}>
      <div className="container-x">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} />
      </div>

      <div className="mt-14 lg:mt-20">
        <Reveal className="container-x">
          <p className="t-label flex items-center gap-4 text-muted">
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            {c.authorities}
          </p>
        </Reveal>
        <Reveal variant="fade" className="mt-7 space-y-5" dir="ltr">
          <Marquee duration={90}>
            <ul className="flex">
              {authorities.slice(0, half).map((p) => (
                <LogoTile key={p.slug} partner={p} dir="partners" />
              ))}
            </ul>
          </Marquee>
          <Marquee duration={100} reverse>
            <ul className="flex">
              {authorities.slice(half).map((p) => (
                <LogoTile key={p.slug} partner={p} dir="partners" />
              ))}
            </ul>
          </Marquee>
        </Reveal>
      </div>

      <div className="container-x mt-16 lg:mt-20">
        <Reveal>
          <p className="t-label flex items-center gap-4 text-muted">
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            {c.banks}
          </p>
        </Reveal>
        <ul className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7" dir="ltr">
          {banks.map((bank, i) => (
            <Reveal
              as="li"
              key={bank.slug}
              delay={i * 60}
              className="group grid h-[5.5rem] place-items-center rounded-xl border border-line bg-tile px-5 transition-[border-color,transform] duration-500 ease-expo hover:-translate-y-1 hover:border-accent"
            >
              <Image
                src={`/images/banks/${bank.slug}.webp`}
                alt={bank.name}
                width={150}
                height={40}
                className="max-h-10 w-auto object-contain transition-transform duration-500 ease-expo group-hover:scale-105"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------- engagement models ---------------------------- */

export function EngagementSection({ t }: { t: Dictionary }) {
  const c = t.home.engagement;
  const e = t.engagement;
  return (
    <section className="bg-sunken py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5">
          {e.modes.map((mode, i) => {
            const last = i === e.modes.length - 1;
            return (
              <Reveal
                as="li"
                key={mode.name}
                delay={i * 90}
                className={cn(
                  "group relative flex flex-col rounded-[1.25rem] border p-6 transition-[transform,border-color] duration-500 ease-expo hover:-translate-y-1.5 lg:p-7",
                  last ? "tone-dark border-transparent bg-[#0c1b23] text-ink sm:col-span-2 lg:col-span-1" : "border-line bg-surface hover:border-accent/60",
                )}
              >
                <span className="t-num text-[0.95rem] text-accent-ink">{pad2(i + 1)}</span>
                <h3 className="t-h4 mt-5 text-ink">{mode.name}</h3>
                <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-ink-soft">{mode.best}</p>
                <dl className="mt-7 space-y-3 border-t border-line pt-5 text-[0.86rem] lang-ar:text-[0.92rem]">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-muted">{e.rows.hours}</dt>
                    <dd className="text-end font-medium text-ink">{mode.hours}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-muted">{e.rows.timeframe}</dt>
                    <dd className="text-end font-medium text-ink">{mode.timeframe}</dd>
                  </div>
                </dl>
              </Reveal>
            );
          })}
        </ol>
        <Reveal className="mt-8 flex flex-col gap-3 rounded-[1.25rem] border border-line p-6 sm:flex-row sm:items-center sm:gap-8 lg:p-8">
          <p className="t-label shrink-0 text-accent-ink">{e.feesTitle}</p>
          <p className="text-[0.98rem] leading-relaxed text-ink-soft">{e.fees}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- FAQ ---------------------------- */

export function FaqSection({ t, items }: { t: Dictionary; items?: { q: string; a: string }[] }) {
  const c = t.home.faq;
  return (
    <section className="py-24 lg:py-36">
      <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <SectionHeading eyebrow={c.eyebrow} title={c.title} />
          </div>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={items ?? t.faq} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- closing call to action ---------------------------- */

export function CtaBand({ locale, t, title, body }: P & { title?: string; body?: string }) {
  const c = t.home.cta;
  return (
    <section className="surface-dark sheet isolate overflow-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image src="/images/hero/columns.webp" alt="" fill sizes="100vw" className="object-cover opacity-[0.22]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)] via-[var(--bg)]/70 to-[var(--bg)]" />
        <div className="lattice absolute inset-0 opacity-[0.05]" />
      </div>
      <div className="container-x relative flex flex-col items-center py-28 text-center lg:py-44">
        <Reveal variant="scale" className="mb-10 opacity-90">
          <Logo variant="mark" className="h-12 w-auto" title="" />
        </Reveal>
        <Reveal>
          <Eyebrow line={false} className="justify-center">
            {c.eyebrow}
          </Eyebrow>
        </Reveal>
        <div className="sd-zoom mt-6">
          <Reveal as="h2" variant="words" className="t-display max-w-5xl">
            <SplitWords text={title ?? c.title} />
          </Reveal>
        </div>
        <Reveal as="p" delay={150} className="t-lead mt-7 max-w-xl">
          {body ?? c.body}
        </Reveal>
        <Reveal delay={250} className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href={href(locale, routes.contact)}>{t.cta.consult}</ButtonLink>
          <a
            href={whatsappLink(t.cta.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fill inline-flex h-13 items-center gap-3 rounded-full border border-line-strong px-7 text-[0.74rem] font-medium uppercase tracking-[0.17em] text-ink transition-colors duration-500 [--btn-fill:var(--ink)] hover:border-ink hover:text-bg lang-ar:text-[0.95rem]"
          >
            <WhatsAppIcon className="size-4" />
            {t.cta.whatsapp}
          </a>
        </Reveal>
        <Reveal delay={350} className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[0.9rem] text-ink-soft">
          <a href={`tel:${site.phone}`} className="link-underline pb-0.5">
            <bdi dir="ltr">{site.phoneDisplay}</bdi>
          </a>
          <span aria-hidden className="size-1 rotate-45 bg-accent/70" />
          <a href={`mailto:${site.email}`} className="link-underline pb-0.5">
            {site.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- small shared bits ---------------------------- */

export function CheckList({ items, columns = 1, className }: { items: string[]; columns?: 1 | 2; className?: string }) {
  return (
    <ul className={cn("grid gap-x-10", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item, i) => (
        <Reveal as="li" key={item} delay={(i % 6) * 50} className="flex items-start gap-4 border-b border-line py-4">
          <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full border border-accent/60 text-accent">
            <Check aria-hidden strokeWidth={2} className="size-3" />
          </span>
          <span className="text-[1rem] leading-snug text-ink">{item}</span>
        </Reveal>
      ))}
    </ul>
  );
}

export function CardLink({ hrefTo, title, body, meta }: { hrefTo: string; title: string; body?: string; meta?: string }) {
  return (
    <Link
      href={hrefTo}
      prefetch
      className="group relative flex h-full flex-col rounded-[1.25rem] border border-line bg-surface p-7 transition-[transform,border-color] duration-500 ease-expo hover:-translate-y-1.5 hover:border-accent/60 lg:p-8"
    >
      {meta && <span className="t-label text-accent-ink">{meta}</span>}
      <span className={cn("t-h4 text-ink", meta && "mt-4")}>{title}</span>
      {body && <span className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">{body}</span>}
      <span className="mt-7 grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
        <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 rtl:-scale-x-100" />
      </span>
    </Link>
  );
}
