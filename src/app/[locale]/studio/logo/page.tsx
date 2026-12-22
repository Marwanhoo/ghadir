import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LogoLockup, LogoMark, LogoSlot } from "@/components/brand/Logos";
import { PageShell } from "@/components/layout/Chrome";
import { SectionHead } from "@/components/home/Sections";
import { Reveal } from "@/components/motion/Reveal";
import { LogoStage, UseLogoButton } from "@/components/studio/Controls";
import { StudioHead } from "@/components/studio/StudioNav";
import { Photo } from "@/components/ui/Photo";
import { advisors } from "@/content/booking";
import { logoConcepts, type LogoId } from "@/content/identities";
import { offices, routes, site } from "@/content/site";
import { studioFor } from "@/content/studio";
import { getI18n } from "@/lib/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { cn, pad2, stripAccent } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const s = studioFor(locale).logo;
  return { ...pageMetadata({ locale, path: routes.studioLogo, title: s.eyebrow, description: stripAccent(s.title), siteName: t.meta.name }), robots: { index: false } };
}

function Tile({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <figure>
      <div className={cn("lg-hover grid h-40 place-items-center overflow-hidden rounded-card", className)}>{children}</div>
      <figcaption className="mt-2.5 text-[0.78rem] font-semibold text-muted lang-ar:text-[0.86rem]">{label}</figcaption>
    </figure>
  );
}

const ArabicLockup = ({ id }: { id: LogoId }) => (
  <span className="inline-flex items-center gap-3">
    <LogoMark id={id} className={id === "meezan" ? "w-16" : "h-10 w-auto"} />
    <span lang="ar" dir="rtl" className="wm-ar text-[1.25rem]">
      ليكس ريزولفو
    </span>
  </span>
);

function Thing({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <Reveal>
      <figure>
        <div className={cn("relative grid h-[21rem] place-items-center overflow-hidden rounded-card bg-sunken", className)}>{children}</div>
        <figcaption className="mt-3 text-[0.86rem] font-semibold text-ink-soft">{label}</figcaption>
      </figure>
    </Reveal>
  );
}

export default async function LogoLabPage() {
  const { locale, t } = await getI18n();
  const s = studioFor(locale).logo;
  const v = s.variations;

  return (
    <PageShell>
      <StudioHead locale={locale} t={t} current="logo" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />

      <div className="space-y-24 pb-28">
        {logoConcepts.map((concept, i) => {
          const story = s.stories[concept.id];
          return (
            <section key={concept.id} id={concept.id} className="container-x scroll-mt-28">
              <div className="grid grid-cols-12 gap-5">
                <Reveal className={cn("col-span-7", i % 2 === 1 && "order-2")}>
                  <LogoStage replayLabel={s.replay} className="dot-grid h-[27rem] rounded-card bg-surface shadow-soft">
                    <LogoLockup id={concept.id} className={concept.id === "meezan" ? "text-[4.4rem]" : "text-[2.7rem]"} />
                  </LogoStage>
                </Reveal>
                <Reveal delay={120} className="col-span-5 flex flex-col rounded-card bg-tint p-9">
                  <div className="flex items-center justify-between">
                    <span className="t-num text-[1rem] text-accent">
                      {pad2(i + 1)} / {pad2(logoConcepts.length)}
                    </span>
                    <UseLogoButton id={concept.id} labels={{ use: s.use, inUse: s.inUse }} />
                  </div>
                  <h2 className="t-h2 mt-8 text-ink">{concept.name[locale]}</h2>
                  <p className="mt-4 font-accent text-[1.45rem] leading-snug text-accent [font-style:var(--accent-style)] lang-ar:font-display lang-ar:not-italic">{concept.idea[locale]}</p>
                  <p className="mt-5 text-[1.02rem] leading-relaxed text-ink-soft">{story.story}</p>
                  <div className="mt-auto pt-8">
                    <p className="t-label text-muted">{s.from}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {story.from.map((item) => (
                        <li key={item} className="chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={200} className="mt-5 grid grid-cols-6 gap-5">
                <Tile label={v.brand} className="tone-brand">
                  <LogoLockup id={concept.id} className={concept.id === "meezan" ? "text-[1.6rem]" : "text-[0.82rem]"} />
                </Tile>
                <Tile label={v.tint} className="bg-tint">
                  <LogoLockup id={concept.id} className={concept.id === "meezan" ? "text-[1.6rem]" : "text-[0.82rem]"} />
                </Tile>
                <Tile label={v.mono} className="logo-mono bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line)]">
                  <LogoLockup id={concept.id} className={concept.id === "meezan" ? "text-[1.6rem]" : "text-[0.82rem]"} />
                </Tile>
                <Tile label={v.icon} className="bg-sunken">
                  <span className="tone-brand grid size-24 place-items-center rounded-[1.6rem] shadow-lift">
                    <LogoMark id={concept.id} className={concept.id === "meezan" ? "w-16" : "size-14"} />
                  </span>
                </Tile>
                <Tile label={v.arabic} className="bg-surface shadow-[inset_0_0_0_1px_var(--line)]">
                  <ArabicLockup id={concept.id} />
                </Tile>
                <Tile label={v.small} className="bg-surface shadow-[inset_0_0_0_1px_var(--line)]">
                  <span className="flex items-end gap-5">
                    <LogoMark id={concept.id} className={concept.id === "meezan" ? "w-14" : "h-10 w-auto"} />
                    <LogoMark id={concept.id} className={concept.id === "meezan" ? "w-9" : "h-6 w-auto"} />
                    <LogoMark id={concept.id} className={concept.id === "meezan" ? "w-6" : "h-4 w-auto"} />
                  </span>
                </Tile>
              </Reveal>
            </section>
          );
        })}
      </div>

      {/* all six at the same size */}
      <section className="bg-tint py-28">
        <div className="container-x">
          <SectionHead eyebrow={s.eyebrow} title={s.sideTitle} lead={s.sideLead} />
          <div className="mt-14 grid grid-cols-6 gap-5">
            {logoConcepts.map((concept, i) => (
              <Reveal key={concept.id} delay={i * 80}>
                <a href={`#${concept.id}`} className="lg-hover group flex flex-col items-center gap-6 rounded-card bg-surface px-4 pb-6 pt-10 shadow-soft transition-all duration-700 ease-expo hover:-translate-y-2 hover:shadow-lift">
                  <span className="grid h-24 place-items-center">
                    <LogoMark id={concept.id} className={concept.id === "meezan" ? "w-28" : "h-20 w-auto"} />
                  </span>
                  <span className="text-center">
                    <span className="t-num block text-[0.84rem] text-accent">{pad2(i + 1)}</span>
                    <span className="t-h4 mt-1 block text-ink">{concept.name[locale]}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* the chosen logo on the things it will live on */}
      <section className="py-28">
        <div className="container-x">
          <SectionHead eyebrow={s.eyebrow} title={s.thingsTitle} lead={s.thingsLead} />
          <div className="mt-14 grid grid-cols-3 gap-x-5 gap-y-10">
            <Thing label={s.things.card}>
              <div className="relative h-44 w-[19rem]" dir="ltr">
                <div className="tone-brand absolute start-0 top-0 grid h-40 w-[16.5rem] -rotate-6 place-items-center rounded-xl shadow-lift">
                  <LogoSlot className="text-[0.86rem]" />
                </div>
                <div className="absolute bottom-0 end-0 flex h-40 w-[16.5rem] rotate-3 flex-col justify-between rounded-xl bg-white p-5 text-[#14272f] shadow-lift">
                  <LogoSlot variant="mark" markClassName="h-8 w-auto" />
                  <div>
                    <p className="text-[0.92rem] font-semibold">{advisors[0].name.en}</p>
                    <p className="text-[0.66rem] opacity-60">{s.cardRole}</p>
                    <p className="mt-2 text-[0.62rem] opacity-70">
                      {site.phoneDisplay} · {site.email}
                    </p>
                  </div>
                </div>
              </div>
            </Thing>

            <Thing label={s.things.letter}>
              <div className="h-[17.5rem] w-[12.4rem] translate-y-6 rounded-sm bg-white p-5 shadow-lift" dir="ltr">
                <LogoSlot className="text-[0.4rem]" />
                <div className="mt-7 space-y-1.5">
                  {[70, 92, 88, 95, 60].map((w, i) => (
                    <span key={i} className="block h-1 rounded-full bg-[#14272f]/15" style={{ width: `${w}%` }} />
                  ))}
                </div>
                <div className="mt-4 space-y-1.5">
                  {[94, 86, 90, 40].map((w, i) => (
                    <span key={i} className="block h-1 rounded-full bg-[#14272f]/15" style={{ width: `${w}%` }} />
                  ))}
                </div>
                <span className="mt-14 block h-px bg-[#14272f]/20" />
                <p className="mt-2 text-[0.36rem] text-[#14272f]/60">{offices[0].address?.en} · Dubai, UAE</p>
              </div>
            </Thing>

            <Thing label={s.things.app} className="bg-[linear-gradient(160deg,var(--c-b3),var(--c-b2))]">
              <div className="grid grid-cols-3 gap-5" dir="ltr">
                {[0, 1, 2, 3, 4, 5].map((n) =>
                  n === 4 ? (
                    <span key={n} className="tone-brand grid size-[4.6rem] place-items-center rounded-[1.25rem] shadow-lift ring-4 ring-white/40">
                      <LogoSlot variant="mark" markClassName="h-10 w-auto" />
                    </span>
                  ) : (
                    <span key={n} className="block size-[4.6rem] rounded-[1.25rem] bg-white/30" />
                  ),
                )}
              </div>
            </Thing>

            <Thing label={s.things.sign} className="!bg-transparent">
              <Photo id="louvre-light" sizes="32vw" className="absolute inset-0" />
              <div aria-hidden className="absolute inset-0 bg-[rgb(10_18_24/0.35)]" />
              <div className="tone-brand relative grid h-32 w-72 place-items-center rounded-lg shadow-lift ring-1 ring-white/20" dir="ltr">
                <LogoSlot className="text-[1rem]" />
              </div>
            </Thing>

            <Thing label={s.things.social}>
              <div className="w-[17rem] overflow-hidden rounded-2xl bg-white text-[#14272f] shadow-lift" dir="ltr">
                <Photo id="dubai-skyline" sizes="20vw" className="h-20" />
                <div className="px-5 pb-5">
                  <span className="tone-brand -mt-8 grid size-16 place-items-center rounded-full ring-4 ring-white">
                    <LogoSlot variant="mark" markClassName="h-8 w-auto" />
                  </span>
                  <p className="mt-3 text-[0.95rem] font-semibold">Lex Resolvo</p>
                  <p className="text-[0.72rem] opacity-60">@lex__resolvo · Dubai, UAE</p>
                  <p className="mt-2 text-[0.72rem] leading-snug opacity-80">{t.meta.tagline}</p>
                </div>
              </div>
            </Thing>

            <Thing label={s.things.mail}>
              <div className="w-[19rem] rounded-xl bg-white p-6 text-[#14272f] shadow-lift" dir="ltr">
                <div className="space-y-1.5">
                  {[88, 64].map((w, i) => (
                    <span key={i} className="block h-1 rounded-full bg-[#14272f]/15" style={{ width: `${w}%` }} />
                  ))}
                </div>
                <span className="mt-5 block h-px bg-[#14272f]/15" />
                <div className="mt-4 flex items-center gap-4">
                  <LogoSlot variant="mark" markClassName="h-11 w-auto" />
                  <div className="border-s border-[#14272f]/15 ps-4">
                    <p className="text-[0.82rem] font-semibold">{advisors[0].name.en}</p>
                    <p className="text-[0.64rem] opacity-60">{s.cardRole} · Lex Resolvo</p>
                    <p className="mt-1 text-[0.62rem] opacity-70">{site.phoneDisplay}</p>
                  </div>
                </div>
              </div>
            </Thing>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
