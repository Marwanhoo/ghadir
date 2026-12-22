import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Bell, Check, FileText, MapPin, Video } from "lucide-react";
import { LocaleFlag } from "@/components/brand/Flags";
import { Counter, HScroll, Magnetic, ScrubText } from "@/components/motion/Effects";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { DeptGlyph, WhatsAppIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow, SplitWords } from "@/components/ui/Text";
import { getDepartments, serviceCount, type Department } from "@/content/departments";
import type { Dictionary } from "@/content/en";
import { getArticles, type Article } from "@/content/insights";
import { authorities, banks, type Partner } from "@/content/partners";
import { insightHref, offices, routes, serviceHref, whatsappLink } from "@/content/site";
import { UAE_CITIES, UAE_DOTS, UAE_MAP } from "@/content/uae-map";
import { href, locales, type Locale } from "@/lib/i18n";
import { cn, fmt, formatDate, pad2 } from "@/lib/utils";

type Base = { locale: Locale; t: Dictionary };

/** Eyebrow, headline that rises word by word, optional lead. */
export function SectionHead({ eyebrow, title, lead, center = false, className }: { eyebrow: string; title: string; lead?: string; center?: boolean; className?: string }) {
  return (
    <div className={cn(center && "mx-auto flex flex-col items-center text-center", className)}>
      <Reveal>
        <Eyebrow center={center}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal as="h2" variant="words" className="t-h2 mt-5">
        <SplitWords text={title} />
      </Reveal>
      {lead && (
        <Reveal as="p" delay={160} className="t-lead mt-5 max-w-xl">
          {lead}
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Statement                                                          */
/* ------------------------------------------------------------------ */

export function StatementSection({ t }: { t: Dictionary }) {
  return (
    <section className="relative py-36">
      <div className="container-x grid grid-cols-12 items-start gap-8">
        <div className="col-span-2 flex justify-end pt-3">
          <Reveal variant="scale" className="flex items-end gap-1.5">
            <span className="block h-16 w-7 rounded-t-full bg-b3" />
            <span className="block h-24 w-7 rounded-t-full bg-b2" />
            <span className="block h-11 w-7 rounded-t-full bg-b1" />
          </Reveal>
        </div>
        <ScrubText text={t.statement} className="col-span-9 font-display text-[clamp(2rem,1.1rem+2.5vw,3.6rem)] leading-[1.14] tracking-[calc(var(--dt)*0.8)] text-ink [font-weight:var(--dw)] lang-ar:leading-[1.55] lang-ar:[font-weight:var(--dw-ar)]" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Departments                                                        */
/* ------------------------------------------------------------------ */

export function DepartmentCard({ locale, t, dept, delay = 0 }: Base & { dept: Department; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link
        href={href(locale, serviceHref(dept.slug))}
        prefetch
        data-cursor={t.cta.open}
        className="glyph-host group relative flex h-full flex-col rounded-card bg-surface p-3 shadow-soft transition-all duration-700 ease-expo hover:-translate-y-2 hover:shadow-lift"
      >
        <div className="arch relative aspect-[4/4.3] bg-sunken">
          <Photo id={dept.photo} sizes="24vw" className="absolute inset-0" imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-110" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(8_18_24/0.5))]" />
          <span className="t-num absolute bottom-4 end-5 text-[2.6rem] leading-none text-white/90">{pad2(dept.index)}</span>
        </div>
        <div className="relative flex flex-1 flex-col px-3 pb-3 pt-11">
          <span className="absolute -top-8 start-3 grid size-16 place-items-center rounded-2xl bg-surface shadow-soft transition-transform duration-700 ease-expo group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
            <DeptGlyph name={dept.glyph} className="size-10" />
          </span>
          <h3 className="t-h4 text-ink">{dept.title}</h3>
          <p className="mt-2 text-[0.94rem] leading-snug text-muted">{dept.tagline}</p>
          <div className="mt-auto flex items-center justify-between pt-6">
            <span className="chip !bg-tint !shadow-none">{fmt(t.departments.count, { n: dept.services.length })}</span>
            <span className="grid size-10 place-items-center rounded-full bg-brand text-on-brand transition-all duration-700 ease-expo group-hover:rotate-45 group-hover:bg-accent group-hover:text-on-accent rtl:group-hover:-rotate-45">
              <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 rtl:-scale-x-100" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function DepartmentsSection({ locale, t }: Base) {
  const departments = getDepartments(locale);
  return (
    <section id="departments" className="relative scroll-mt-28 pb-36">
      <div className="container-x">
        <div className="flex items-end justify-between gap-10">
          <SectionHead eyebrow={t.departments.eyebrow} title={t.departments.title} lead={t.departments.lead} />
          <Reveal delay={200} className="shrink-0 pb-2">
            <TextLink href={href(locale, routes.services)}>{t.nav.allServices}</TextLink>
          </Reveal>
        </div>
        <div className="mt-16 grid grid-cols-4 gap-5">
          {departments.map((dept, i) => (
            <DepartmentCard key={dept.slug} locale={locale} t={t} dept={dept} delay={(i % 4) * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  How it works — four steps on a track that moves sideways           */
/* ------------------------------------------------------------------ */

function StepCard({ index, title, text, children }: { index: number; title: string; text: string; children: ReactNode }) {
  return (
    <article className="flex h-[26.5rem] w-[33rem] shrink-0 flex-col rounded-card bg-surface p-5 shadow-soft">
      <div className="relative h-[14.25rem] overflow-hidden rounded-[calc(var(--r-card)*0.7)] bg-sunken">{children}</div>
      <div className="flex flex-1 items-end gap-6 px-3 pb-2 pt-5">
        <span className="t-num text-[5.2rem] leading-[0.8] text-accent">{index}</span>
        <div>
          <h3 className="t-h3 text-ink">{title}</h3>
          <p className="mt-2.5 text-[1rem] leading-snug text-ink-soft">{text}</p>
        </div>
      </div>
    </article>
  );
}

const row = "flex h-11 items-center gap-3 rounded-xl bg-surface px-2.5 text-[0.86rem] font-semibold text-ink shadow-soft";

export function HowSection({ locale, t }: Base) {
  const m = t.how.mock;
  const departments = getDepartments(locale);
  const steps = t.how.steps;
  return (
    <section id="how" className="relative bg-tint">
      <HScroll
        head={
          <div className="container-x mb-12 flex items-end justify-between gap-10">
            <SectionHead eyebrow={t.how.eyebrow} title={t.how.title} />
            <Reveal delay={200} className="pb-2">
              <ButtonLink href={href(locale, routes.book)} variant="accent">
                {t.cta.book}
              </ButtonLink>
            </Reveal>
          </div>
        }
        trackClassName="gap-6 ps-(--gutter) pe-(--gutter)"
      >
        {/* 1 — choose a department */}
        <StepCard index={1} title={steps[0].title} text={steps[0].text}>
          <div className="absolute inset-x-6 top-5 flex flex-col gap-2.5">
            {departments.slice(0, 3).map((dept, i) => (
              <div key={dept.slug} className={cn(row, i === 0 && "animate-[tap_3.2s_ease-in-out_infinite] shadow-[inset_0_0_0_2px_var(--accent)]")}>
                <span className="grid size-7 place-items-center rounded-lg bg-tint">
                  <DeptGlyph name={dept.glyph} className="size-5" />
                </span>
                <span className="flex-1 truncate">{dept.title}</span>
                {i === 0 && (
                  <span className="grid size-5 place-items-center rounded-full bg-accent text-on-accent">
                    <Check aria-hidden strokeWidth={3.2} className="size-3" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </StepCard>

        {/* 2 — pick a time */}
        <StepCard index={2} title={steps[1].title} text={steps[1].text}>
          <div className="absolute inset-x-6 top-5">
            <div className="grid grid-cols-5 gap-2" dir="ltr">
              {[14, 15, 16, 17, 18].map((d, i) => (
                <span key={d} className={cn("grid h-14 place-items-center rounded-xl text-[1.05rem] font-semibold", i === 1 ? "bg-brand text-on-brand" : "bg-surface text-ink shadow-soft")}>
                  {d}
                </span>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2" dir="ltr">
              {["13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"].map((time, i) => (
                <span
                  key={time}
                  className={cn(
                    "grid h-10 place-items-center rounded-lg text-[0.84rem] font-semibold",
                    i === 2 ? "animate-[tap_3.2s_ease-in-out_0.8s_infinite] bg-accent text-on-accent" : i === 0 || i === 5 ? "bg-transparent text-muted/60 line-through" : "bg-surface text-ink shadow-soft",
                  )}
                >
                  {time}
                </span>
              ))}
            </div>
          </div>
        </StepCard>

        {/* 3 — meet your advisor */}
        <StepCard index={3} title={steps[2].title} text={steps[2].text}>
          <div className="absolute inset-5 flex gap-3">
            <div className="relative flex flex-1 flex-col items-center justify-center rounded-2xl bg-brand text-on-brand">
              <span className="grid size-16 place-items-center rounded-full bg-accent text-[1.2rem] font-semibold text-on-accent">LH</span>
              <div className="mt-4 flex h-6 items-center gap-1" dir="ltr">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <span key={i} className="block h-full w-1 origin-center rounded-full bg-on-brand/80 animate-[wave_1.1s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.12}s` }} />
                ))}
              </div>
              <span className="chip absolute start-3 top-3 !h-7 !bg-white/15 !text-white !shadow-none">
                <span className="size-1.5 animate-blink rounded-full bg-[#ff5a4d]" />
                {m.live}
              </span>
            </div>
            <div className="flex w-[9.5rem] flex-col gap-3">
              <div className="grid flex-1 place-items-center rounded-2xl bg-surface shadow-soft">
                <Video aria-hidden strokeWidth={1.6} className="size-7 text-accent" />
              </div>
              <div className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-surface shadow-soft">
                {locales.map((l) => (
                  <LocaleFlag key={l} locale={l} className="text-[1.05rem]" />
                ))}
              </div>
            </div>
          </div>
        </StepCard>

        {/* 4 — everything in one place */}
        <StepCard index={4} title={steps[3].title} text={steps[3].text}>
          <div className="absolute inset-x-6 top-5 flex flex-col gap-3">
            <div className="rounded-xl bg-surface p-3.5 shadow-soft">
              <div className="flex items-center justify-between text-[0.76rem] font-semibold text-muted lang-ar:text-[0.84rem]">
                {t.app.mock.stages.map((stage) => (
                  <span key={stage}>{stage}</span>
                ))}
              </div>
              <div className="relative mt-2.5 h-1.5 rounded-full bg-sunken">
                <span className="absolute inset-y-0 start-0 w-full origin-[0_50%] animate-[shimmer_3s_linear_infinite] rounded-full bg-[linear-gradient(90deg,var(--accent),var(--spark),var(--accent))] bg-[length:200%_100%] rtl:origin-[100%_50%]" />
              </div>
            </div>
            <div className={row}>
              <span className="grid size-7 place-items-center rounded-lg bg-accent-soft text-accent">
                <FileText aria-hidden strokeWidth={2} className="size-4" />
              </span>
              <span className="flex-1 truncate">{m.file}</span>
              <Check aria-hidden strokeWidth={3} className="size-4 text-ok" />
            </div>
            <div className={row}>
              <span className="grid size-7 place-items-center rounded-lg bg-accent-soft text-accent">
                <Check aria-hidden strokeWidth={2.6} className="size-4" />
              </span>
              <span className="flex-1 truncate">{m.summary}</span>
              <span className="size-2 animate-blink rounded-full bg-accent" />
            </div>
          </div>
        </StepCard>
      </HScroll>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  The Emirates: map, jurisdictions, offices                          */
/* ------------------------------------------------------------------ */

/** The dotted map with the seven emirates' capitals; the three offices pulse and carry their name. */
export function UaeMap({ locale, className }: { locale: Locale; className?: string }) {
  const names = Object.fromEntries(offices.map((o) => [o.id, o.city[locale]]));
  return (
    <div className={cn("relative", className)} dir="ltr">
      <svg viewBox={`0 0 ${UAE_MAP.width} ${UAE_MAP.height}`} className="block w-full" aria-hidden>
        <g fill="var(--line-strong)">
          {UAE_DOTS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={UAE_MAP.dot} />
          ))}
        </g>
        {UAE_CITIES.filter((c) => !c.office).map((city) => (
          <circle key={city.id} cx={city.x} cy={city.y} r="5" fill="var(--bg)" stroke="var(--ink-soft)" strokeWidth="2" />
        ))}
      </svg>
      {UAE_CITIES.filter((c) => c.office).map((city, i) => (
        <div key={city.id} className="absolute" style={{ left: `${(city.x / UAE_MAP.width) * 100}%`, top: `${(city.y / UAE_MAP.height) * 100}%` }}>
          <span className="absolute -start-2.5 -top-2.5 block size-5">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" style={{ animationDelay: `${i * 0.6}s` }} />
            <span className="absolute inset-0 rounded-full border-[3px] border-bg bg-accent shadow-soft" />
          </span>
          <span
            lang={locale}
            className={cn(
              "absolute whitespace-nowrap rounded-full bg-brand px-3.5 py-1.5 text-[0.84rem] font-semibold text-on-brand shadow-soft",
              city.id === "abu-dhabi" ? "-top-11 end-1" : city.id === "dubai" ? "-top-4 end-5" : "start-5 top-1",
            )}
          >
            {names[city.id]}
          </span>
        </div>
      ))}
    </div>
  );
}

export function OfficeCards({ locale, t }: Base) {
  return (
    <div className="grid grid-cols-3 gap-5">
      {offices.map((office, i) => (
        <Reveal key={office.id} delay={i * 110}>
          <a
            href={office.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor={t.emirates.directions}
            className="group block rounded-card bg-surface p-3 shadow-soft transition-all duration-700 ease-expo hover:-translate-y-2 hover:shadow-lift"
          >
            <div className="arch relative aspect-[5/3.6] bg-sunken">
              <Photo id={office.photo} sizes="32vw" className="absolute inset-0" imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-110" />
            </div>
            <div className="flex items-start justify-between gap-4 px-3 pb-3 pt-5">
              <div>
                <p className="t-label text-accent">{t.emirates.office}</p>
                <h3 className="t-h3 mt-1.5 text-ink">{office.city[locale]}</h3>
                <p className="mt-2 flex items-start gap-2 text-[0.94rem] leading-snug text-ink-soft">
                  <MapPin aria-hidden strokeWidth={1.8} className="mt-0.5 size-4 shrink-0 text-accent" />
                  {office.address ? office.address[locale] : t.emirates.addressPending}
                </p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-tint text-ink transition-all duration-700 ease-expo group-hover:rotate-45 group-hover:bg-accent group-hover:text-on-accent rtl:group-hover:-rotate-45">
                <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 rtl:-scale-x-100" />
              </span>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export function EmiratesSection({ locale, t }: Base) {
  return (
    <section className="relative py-36">
      <div className="container-x">
        <div className="grid grid-cols-12 items-center gap-10">
          <div className="col-span-5">
            <SectionHead eyebrow={t.emirates.eyebrow} title={t.emirates.title} lead={t.emirates.lead} />
            <ul className="mt-12 border-t border-line">
              {t.emirates.jurisdictions.map((item, i) => (
                <Reveal as="li" key={item.name} delay={i * 80} className="group flex items-baseline gap-5 border-b border-line py-5">
                  <span className="t-num w-8 shrink-0 text-[0.95rem] text-accent">{pad2(i + 1)}</span>
                  <span className="t-h4 flex-1 text-ink transition-transform duration-500 ease-expo group-hover:translate-x-2 rtl:group-hover:-translate-x-2">{item.name}</span>
                  <span className="max-w-[15rem] text-end text-[0.9rem] leading-snug text-muted">{item.note}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal variant="scale" className="col-span-7">
            <UaeMap locale={locale} />
          </Reveal>
        </div>
        <div className="mt-20">
          <OfficeCards locale={locale} t={t} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Numbers                                                            */
/* ------------------------------------------------------------------ */

export function NumbersBand({ t }: { t: Dictionary }) {
  const items = [
    { value: getDepartments("en").length, label: t.numbers.departments },
    { value: serviceCount, label: t.numbers.services },
    { value: locales.length, label: t.numbers.languages },
    { value: offices.length, label: t.numbers.offices },
  ];
  return (
    <section className="pb-36">
      <div className="container-x">
        <div className="grid grid-cols-4 overflow-hidden rounded-card bg-surface shadow-soft">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={i * 100} className="relative border-line px-9 py-12 not-first:border-s">
              <p className="t-num text-[clamp(4rem,2rem+5vw,7.5rem)] leading-[0.9] text-ink">
                <Counter value={item.value} />
              </p>
              <p className="mt-4 flex items-center gap-2.5 text-[1rem] font-medium text-ink-soft">
                <span aria-hidden className={cn("size-2.5 shrink-0 rounded-full", ["bg-b1", "bg-b2", "bg-b3", "bg-b4"][i])} />
                {item.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  The app — a preview of the next phase                              */
/* ------------------------------------------------------------------ */

/** A phone drawn in CSS; its screen always uses the light page colours, whatever block it sits on. */
export function Phone({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cn("tone-page relative h-[35rem] w-[17.2rem] shrink-0 rounded-[2.7rem] bg-[#0b0f14] p-[0.55rem] shadow-lift", className)} style={style}>
      <div className="relative flex size-full flex-col overflow-hidden rounded-[2.2rem] bg-bg text-ink">
        <span aria-hidden className="absolute start-1/2 top-2.5 z-10 h-[1.35rem] w-[5.2rem] -translate-x-1/2 rounded-full bg-[#0b0f14] rtl:translate-x-1/2" />
        {children}
      </div>
    </div>
  );
}

export function AppHomeScreen({ t }: { t: Dictionary }) {
  const m = t.app.mock;
  return (
    <>
      <div className="px-5 pb-3 pt-12">
        <p className="text-[0.74rem] text-muted lang-ar:text-[0.82rem]">Lex Resolvo</p>
        <p className="t-h4 mt-0.5">{m.greeting}</p>
      </div>
      <div className="mx-4 rounded-2xl bg-brand p-4 text-on-brand">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] opacity-70 lang-ar:text-[0.8rem]">{m.next}</p>
        <p className="mt-1.5 text-[1.05rem] font-semibold">{m.when}</p>
        <span className="mt-3.5 flex h-9 items-center justify-center gap-2 rounded-full bg-accent text-[0.8rem] font-semibold text-on-accent animate-[tap_3s_ease-in-out_infinite]">
          <Video aria-hidden strokeWidth={2.2} className="size-3.5" />
          {m.join}
        </span>
      </div>
      <div className="mx-4 mt-3 rounded-2xl bg-surface p-4 shadow-soft">
        <p className="text-[0.76rem] font-semibold lang-ar:text-[0.84rem]">{m.tracker}</p>
        <div className="mt-3 flex items-center" dir="ltr">
          {m.stages.map((stage, i) => (
            <span key={stage} className="flex flex-1 items-center last:flex-none">
              <span className={cn("grid size-5 place-items-center rounded-full text-[0.6rem]", i < 2 ? "bg-accent text-on-accent" : "bg-sunken text-muted")}>{i < 2 ? "✓" : i + 1}</span>
              {i < 2 && <span className={cn("h-[3px] flex-1", i === 0 ? "bg-accent" : "bg-sunken")} />}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[0.7rem] text-muted lang-ar:text-[0.78rem]">{m.stages[1]}</p>
      </div>
      <div className="mx-4 mt-3 flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-soft">
        <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
          <FileText aria-hidden strokeWidth={2} className="size-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.7rem] text-muted lang-ar:text-[0.78rem]">{m.docs}</span>
          <span className="block truncate text-[0.8rem] font-semibold">{m.newDoc}</span>
        </span>
      </div>
      <div className="mt-auto grid grid-cols-4 border-t border-line bg-surface px-2 pb-4 pt-2.5">
        {m.tabs.map((tab, i) => (
          <span key={tab} className={cn("flex flex-col items-center gap-1 text-[0.6rem] font-semibold lang-ar:text-[0.68rem]", i === 0 ? "text-accent" : "text-muted")}>
            <span className={cn("size-5 rounded-md", i === 0 ? "bg-accent" : "bg-sunken")} />
            {tab}
          </span>
        ))}
      </div>
    </>
  );
}

export function AppChatScreen({ t }: { t: Dictionary }) {
  const m = t.app.mock;
  return (
    <>
      <div className="flex items-center gap-3 border-b border-line px-5 pb-3 pt-12">
        <span className="grid size-9 place-items-center rounded-full bg-brand text-[0.72rem] font-semibold text-on-brand">LH</span>
        <span>
          <span className="block text-[0.86rem] font-semibold">{m.tabs[3]}</span>
          <span className="flex items-center gap-1.5 text-[0.68rem] text-muted lang-ar:text-[0.76rem]">
            <span className="size-1.5 rounded-full bg-ok" />
            {t.how.mock.live}
          </span>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-4 pt-4 text-[0.8rem] leading-snug lang-ar:text-[0.86rem]">
        <p className="max-w-[82%] self-start rounded-2xl rounded-es-md bg-surface px-3.5 py-2.5 shadow-soft">{m.chatIn}</p>
        <div className="flex max-w-[82%] items-center gap-2.5 self-start rounded-2xl bg-surface p-2.5 shadow-soft">
          <span className="grid size-8 place-items-center rounded-lg bg-accent-soft text-accent">
            <FileText aria-hidden strokeWidth={2} className="size-4" />
          </span>
          <span className="truncate font-semibold">{t.how.mock.file}</span>
        </div>
        <p className="max-w-[82%] self-end rounded-2xl rounded-ee-md bg-accent px-3.5 py-2.5 text-on-accent">{m.chatOut}</p>
        <div className="mt-1 flex gap-1 self-start rounded-full bg-surface px-3.5 py-3 shadow-soft" dir="ltr">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
      <div className="mx-4 mb-5 flex h-11 items-center rounded-full bg-surface px-4 text-[0.76rem] text-muted shadow-soft">…</div>
    </>
  );
}

export function AppSection({ t }: { t: Dictionary }) {
  return (
    <section className="px-(--gutter) pb-36">
      <div className="tone-brand relative mx-auto max-w-[98rem] overflow-clip rounded-[2.5rem]">
        <div aria-hidden className="pointer-events-none absolute -end-24 -top-24 size-[34rem] rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]" />
        <div className="relative grid grid-cols-12 items-center gap-10 px-20 pt-20">
          <div className="col-span-6 pb-20">
            <Reveal>
              <span className="chip !bg-transparent !text-ink !shadow-[inset_0_0_0_1px_var(--line-strong)]">
                <span className="size-1.5 animate-blink rounded-full bg-accent" />
                {t.app.soon}
              </span>
            </Reveal>
            <Reveal as="h2" variant="words" className="t-h2 mt-7">
              <SplitWords text={t.app.title} />
            </Reveal>
            <Reveal as="p" delay={150} className="t-lead mt-6 max-w-lg">
              {t.app.lead}
            </Reveal>
            <ul className="mt-10 space-y-4">
              {t.app.features.map((feature, i) => (
                <Reveal as="li" key={feature} delay={200 + i * 90} className="flex items-center gap-4 text-[1.08rem] font-medium text-ink">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                    <Check aria-hidden strokeWidth={3} className="size-4" />
                  </span>
                  {feature}
                </Reveal>
              ))}
            </ul>
            <Reveal delay={500} className="mt-10 flex gap-3">
              {["iOS", "Android"].map((store) => (
                <span key={store} className="flex h-12 items-center gap-2.5 rounded-full border border-line-strong px-5 text-[0.9rem] font-semibold text-ink-soft" dir="ltr">
                  <span className="size-2 rounded-full bg-accent" />
                  {store}
                </span>
              ))}
            </Reveal>
          </div>

          <div className="relative col-span-6 flex h-[36rem] items-end justify-center gap-6 self-end" dir="ltr">
            <Reveal delay={150} className="translate-y-16">
              <Phone className="rotate-[-5deg]">
                <AppChatScreen t={t} />
              </Phone>
            </Reveal>
            <Reveal delay={300} className="translate-y-6">
              <Phone>
                <AppHomeScreen t={t} />
              </Phone>
            </Reveal>
            <Reveal delay={650} className="absolute start-0 top-6">
              <span className="tone-page flex animate-float items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-[0.86rem] font-semibold text-ink shadow-lift">
                <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Bell aria-hidden strokeWidth={2} className="size-4" />
                </span>
                {t.app.mock.renewal}
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Free zones, authorities and banks                                  */
/* ------------------------------------------------------------------ */

function LogoTile({ partner, dir }: { partner: Partner; dir: "partners" | "banks" }) {
  return (
    <li className="mx-2.5 grid h-24 w-44 shrink-0 place-items-center rounded-2xl bg-white p-4 shadow-soft">
      <Image src={`/images/${dir}/${partner.slug}.webp`} alt={partner.name} width={160} height={72} className="max-h-14 w-auto object-contain" />
    </li>
  );
}

export function PartnersSection({ t }: { t: Dictionary }) {
  const half = Math.ceil(authorities.length / 2);
  return (
    <section className="overflow-hidden pb-36">
      <div className="container-x">
        <SectionHead eyebrow={t.partners.eyebrow} title={t.partners.title} className="max-w-4xl [&_h2]:!text-[clamp(1.8rem,1.1rem+2vw,3rem)]" />
      </div>
      <Reveal variant="fade" className="mt-14 space-y-5">
        <Marquee duration={90} ltr>
          <ul className="flex" aria-label={t.partners.authorities}>
            {authorities.slice(0, half).map((partner) => (
              <LogoTile key={partner.slug} partner={partner} dir="partners" />
            ))}
          </ul>
        </Marquee>
        <Marquee duration={80} reverse ltr>
          <ul className="flex" aria-label={t.partners.banks}>
            {[...banks, ...authorities.slice(half)].map((partner) => (
              <LogoTile key={partner.slug} partner={partner} dir={banks.includes(partner) ? "banks" : "partners"} />
            ))}
          </ul>
        </Marquee>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Insights                                                           */
/* ------------------------------------------------------------------ */

export function ArticleCard({ locale, t, article, delay = 0, deptTitle }: Base & { article: Article; delay?: number; deptTitle?: string }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link href={href(locale, insightHref(article.slug))} prefetch data-cursor={t.cta.open} className="group flex h-full flex-col">
        <div className="relative aspect-[16/11] overflow-hidden rounded-card bg-sunken">
          <Photo id={article.photo} sizes="32vw" className="absolute inset-0" imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-110" />
          {deptTitle && <span className="chip absolute start-4 top-4">{deptTitle}</span>}
        </div>
        <div className="flex flex-1 flex-col px-1 pt-6">
          <p className="flex items-center gap-3 text-[0.82rem] font-medium text-muted">
            <time dateTime={article.date}>{formatDate(locale, article.date)}</time>
            <span aria-hidden className="size-1 rounded-full bg-line-strong" />
            {fmt(t.insights.read, { n: article.minutes })}
          </p>
          <h3 className="t-h3 mt-3 text-ink">
            <span className="link-underline pb-1 [background-size:0%_2px] group-hover:[background-size:100%_2px]">{article.title}</span>
          </h3>
          <p className="mt-3 text-[1rem] leading-snug text-ink-soft">{article.excerpt}</p>
        </div>
      </Link>
    </Reveal>
  );
}

export function InsightsSection({ locale, t }: Base) {
  const articles = getArticles(locale).slice(0, 3);
  const titles = Object.fromEntries(getDepartments(locale).map((d) => [d.slug, d.title]));
  return (
    <section className="pb-36">
      <div className="container-x">
        <div className="flex items-end justify-between gap-10">
          <SectionHead eyebrow={t.insights.eyebrow} title={t.insights.title} lead={t.insights.lead} />
          <Reveal delay={200} className="shrink-0 pb-2">
            <TextLink href={href(locale, routes.insights)}>{t.insights.all}</TextLink>
          </Reveal>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <ArticleCard key={article.slug} locale={locale} t={t} article={article} delay={i * 110} deptTitle={titles[article.dept]} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Closing call to action                                             */
/* ------------------------------------------------------------------ */

export function ClosingSection({ locale, t }: Base) {
  return (
    <section className="relative overflow-clip pt-10">
      <div className="container-x flex flex-col items-center text-center">
        <Reveal as="h2" variant="words" className="t-h1 max-w-[16ch] text-ink">
          <SplitWords text={t.closing.title} />
        </Reveal>
        <Reveal as="p" delay={200} className="t-lead mt-7">
          {t.closing.lead}
        </Reveal>
        <Reveal delay={320} className="mt-10 flex items-center gap-4">
          <Magnetic>
            <ButtonLink href={href(locale, routes.book)} variant="accent">
              {t.cta.book}
            </ButtonLink>
          </Magnetic>
          <ButtonLink href={whatsappLink(t.cta.whatsappText)} variant="ghost" arrow={false}>
            <span className="flex items-center gap-2.5">
              <WhatsAppIcon className="size-[1.15rem]" />
              {t.cta.whatsapp}
            </span>
          </ButtonLink>
        </Reveal>
      </div>
      {/* the skyline, seen through one last wide arch */}
      <Reveal variant="arch" className="relative mx-auto mt-20 h-[26rem] w-[min(92rem,calc(100%-2*var(--gutter)))] overflow-hidden rounded-t-[13rem]">
        <Photo id="dubai-skyline" sizes="100vw" className="absolute inset-0" imgClassName="ken-burns object-[50%_38%]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,var(--c-brand))] opacity-70" />
      </Reveal>
    </section>
  );
}
