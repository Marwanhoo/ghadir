import type { Metadata } from "next";
import Image from "next/image";
import { LocaleFlag } from "@/components/brand/Flags";
import { LogoMark } from "@/components/brand/Logos";
import { PageShell } from "@/components/layout/Chrome";
import { ClosingSection, OfficeCards, SectionHead } from "@/components/home/Sections";
import { Parallax } from "@/components/motion/Effects";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PageHead } from "@/components/ui/PageHead";
import { Photo } from "@/components/ui/Photo";
import { advisors } from "@/content/booking";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { cn, pad2, stripAccent } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.about, title: t.about.eyebrow, description: `${stripAccent(t.about.title)} ${t.about.lead}`, siteName: t.meta.name });
}

const tones = ["bg-b1 text-white", "bg-b2 text-white", "bg-b3 text-ink", "bg-b4 text-white"];
/* one simple shape per value: a square, a circle, an arch and a ring */
const shapes = [
  <span key="a" className="block size-14 rounded-xl bg-b1 transition-transform duration-700 ease-expo group-hover:rotate-12" />,
  <span key="b" className="block size-14 rounded-full bg-b2 transition-transform duration-700 ease-expo group-hover:scale-110" />,
  <span key="c" className="block h-14 w-11 rounded-t-full bg-b3 transition-transform duration-700 ease-expo group-hover:-translate-y-1.5" />,
  <span key="d" className="block size-14 rounded-full border-[0.6rem] border-b4 transition-transform duration-700 ease-expo group-hover:rotate-90" />,
];

export default async function AboutPage() {
  const { locale, t } = await getI18n();
  const a = t.about;
  return (
    <PageShell>
      <PageHead eyebrow={a.eyebrow} title={a.title} lead={a.lead} photo="burj-sunset">
        <ButtonLink href={href(locale, routes.book)}>{t.cta.book}</ButtonLink>
        <ButtonLink href={href(locale, routes.services)} variant="ghost">
          {t.cta.explore}
        </ButtonLink>
      </PageHead>

      {/* what the name says */}
      <section className="relative z-10 bg-bg py-28">
        <div className="container-x">
          <SectionHead eyebrow={t.meta.name} title={a.nameTitle} />
          <div className="mt-14 grid grid-cols-12 gap-5">
            {a.nameParts.map((part, i) => (
              <Reveal key={part.word} delay={i * 120} className={cn("col-span-4 flex min-h-[21rem] flex-col justify-between rounded-card p-9", i === 0 ? "bg-tint" : "bg-surface shadow-soft")}>
                <span className="t-num text-[1rem] text-accent">{pad2(i + 1)}</span>
                <div>
                  <p className="t-h1 text-ink" dir="ltr" lang="la">
                    {part.word}
                  </p>
                  <p className="mt-4 text-[1.1rem] text-ink-soft">{part.meaning}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={260} className="tone-brand lg-hover col-span-4 flex min-h-[21rem] flex-col justify-between rounded-card p-9">
              <LogoMark id="resolve" className="size-20" />
              <p className="t-h3">{a.nameResult}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* a strip of the country, drifting at different speeds */}
      <section className="pb-28">
        <div className="container-x grid grid-cols-12 items-end gap-5">
          <Parallax amount={60} className="col-span-3">
            <Photo id="mosque-hall" sizes="24vw" className="aspect-[3/4.2] rounded-t-full" />
          </Parallax>
          <Parallax amount={-50} className="col-span-6">
            <Photo id="creek-trade" sizes="48vw" className="aspect-[16/10] rounded-card" />
          </Parallax>
          <Parallax amount={90} className="col-span-3">
            <Photo id="dunes-sunset" sizes="24vw" className="aspect-[3/4.2] rounded-t-full" />
          </Parallax>
        </div>
      </section>

      {/* how we work */}
      <section className="bg-tint py-28">
        <div className="container-x">
          <SectionHead eyebrow={a.eyebrow} title={a.valuesTitle} />
          <div className="mt-14 grid grid-cols-4 gap-5">
            {a.values.map((value, i) => (
              <Reveal key={value.title} delay={i * 100} className="group flex min-h-[19rem] flex-col justify-between rounded-card bg-surface p-8 shadow-soft transition-all duration-700 ease-expo hover:-translate-y-2 hover:shadow-lift">
                {shapes[i]}
                <div>
                  <h3 className="t-h3 text-ink">{value.title}</h3>
                  <p className="mt-3 text-[1rem] leading-snug text-ink-soft">{value.text}</p>
                  {i === 2 && (
                    <p className="mt-5 flex gap-2 text-[1.3rem]">
                      {(["ar", "en", "fr"] as const).map((l) => (
                        <LocaleFlag key={l} locale={l} />
                      ))}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* people */}
      <section className="py-28">
        <div className="container-x">
          <div className="flex items-end justify-between gap-8">
            <SectionHead eyebrow={a.eyebrow} title={a.teamTitle} lead={a.teamLead} />
            <Reveal delay={150}>
              <span className="chip">
                <span className="size-1.5 animate-blink rounded-full bg-accent" />
                {t.services.sampleProfiles}
              </span>
            </Reveal>
          </div>
          <div className="mt-12 grid grid-cols-4 gap-5">
            <Reveal className="tone-brand flex flex-col justify-between rounded-card p-6">
              <Image src="/images/team/mustafa-mahmoud.webp" alt="Mustafa Mahmoud" width={230} height={230} className="size-20 rounded-full object-cover ring-2 ring-line-strong" />
              <div className="mt-8">
                <h3 className="t-h4" dir="ltr">
                  Mustafa Mahmoud
                </h3>
                <p className="mt-1 text-[0.92rem] text-ink-soft">{a.founderRole}</p>
              </div>
            </Reveal>
            {advisors.slice(0, 7).map((advisor, i) => (
              <Reveal key={advisor.id} delay={((i + 1) % 4) * 90} className="rounded-card bg-surface p-6 shadow-soft">
                <span className={cn("grid size-20 place-items-center rounded-full text-[1.4rem] font-semibold", tones[advisor.tone - 1])} dir="ltr">
                  {advisor.initials}
                </span>
                <h3 className="t-h4 mt-8 text-ink">{advisor.name[locale]}</h3>
                <p className="mt-1 text-[0.92rem] text-muted">{advisor.role[locale]}</p>
                <p className="mt-4 flex gap-1.5">
                  {advisor.languages.map((l) => (
                    <LocaleFlag key={l} locale={l} />
                  ))}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* places */}
      <section className="pb-32">
        <div className="container-x">
          <SectionHead eyebrow={t.emirates.eyebrow} title={a.placesTitle} />
          <div className="mt-12">
            <OfficeCards locale={locale} t={t} />
          </div>
        </div>
      </section>

      <ClosingSection locale={locale} t={t} />
    </PageShell>
  );
}
