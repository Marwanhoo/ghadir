import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/brand/Logos";
import { PageShell } from "@/components/layout/Chrome";
import { SectionHead } from "@/components/home/Sections";
import { Reveal } from "@/components/motion/Reveal";
import { StudioHead } from "@/components/studio/StudioNav";
import { identities, logoIds } from "@/content/identities";
import { photos } from "@/content/photos";
import { routes } from "@/content/site";
import { studioFor } from "@/content/studio";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { cn, pad2, stripAccent } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const s = studioFor(locale).hub;
  return { ...pageMetadata({ locale, path: routes.studio, title: s.eyebrow, description: stripAccent(s.title), siteName: t.meta.name }), robots: { index: false } };
}

export default async function StudioPage() {
  const { locale, t } = await getI18n();
  const studio = studioFor(locale);
  const s = studio.hub;
  const board = "group relative flex min-h-[25rem] flex-col justify-between overflow-hidden rounded-card p-9 transition-all duration-700 ease-expo hover:-translate-y-2 hover:shadow-lift";
  const cta = (label: string) => (
    <span className="mt-6 flex items-center gap-2 text-[0.95rem] font-semibold text-accent">
      {label}
      <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
    </span>
  );

  return (
    <PageShell>
      <StudioHead locale={locale} t={t} current="overview" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />

      {/* the four boards */}
      <section className="pb-24">
        <div className="container-x grid grid-cols-2 gap-5">
          <Reveal>
            <Link href={href(locale, routes.studioLogo)} className={cn(board, "lg-hover bg-surface shadow-soft")}>
              <div className="grid grid-cols-6 items-center gap-4">
                {logoIds.map((id) => (
                  <span key={id} className="grid h-20 place-items-center">
                    <LogoMark id={id} className={id === "meezan" ? "w-full" : "h-14 w-auto"} />
                  </span>
                ))}
              </div>
              <div>
                <span className="t-num text-[0.95rem] text-accent">01</span>
                <h2 className="t-h2 mt-2 text-ink">{s.boards.logo.title}</h2>
                <p className="mt-3 max-w-md text-[1.05rem] text-ink-soft">{s.boards.logo.text}</p>
                {cta(s.boards.logo.cta)}
              </div>
            </Link>
          </Reveal>

          <Reveal delay={110}>
            <Link href={href(locale, routes.studioIdentity)} className={cn(board, "bg-tint")}>
              <div className="grid grid-cols-4 gap-3" dir="ltr">
                {identities.map((identity) => (
                  <span key={identity.id} className="flex h-24 overflow-hidden rounded-2xl shadow-soft transition-transform duration-700 ease-expo group-hover:-translate-y-1">
                    {identity.swatches.map((hex) => (
                      <span key={hex} className="flex-1" style={{ background: hex }} />
                    ))}
                  </span>
                ))}
              </div>
              <div>
                <span className="t-num text-[0.95rem] text-accent">02</span>
                <h2 className="t-h2 mt-2 text-ink">{s.boards.identity.title}</h2>
                <p className="mt-3 max-w-md text-[1.05rem] text-ink-soft">{s.boards.identity.text}</p>
                {cta(s.boards.identity.cta)}
              </div>
            </Link>
          </Reveal>

          <Reveal>
            <Link href={href(locale, routes.studioPlan)} className={cn(board, "tone-brand")}>
              <div className="flex items-center gap-3" dir="ltr">
                {[studio.plan.surfaces.web.title, studio.plan.surfaces.app.title, studio.plan.surfaces.admin.title].map((label, i) => (
                  <span key={label} className="flex flex-1 items-center gap-3">
                    <span className="flex h-20 flex-1 items-center justify-center rounded-2xl bg-surface px-3 text-center text-[0.88rem] font-semibold text-ink" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
                      {label}
                    </span>
                    {i < 2 && <span aria-hidden className="h-px w-5 bg-line-strong" />}
                  </span>
                ))}
              </div>
              <div>
                <span className="t-num text-[0.95rem] text-accent">03</span>
                <h2 className="t-h2 mt-2">{s.boards.plan.title}</h2>
                <p className="mt-3 max-w-md text-[1.05rem] text-ink-soft">{s.boards.plan.text}</p>
                {cta(s.boards.plan.cta)}
              </div>
            </Link>
          </Reveal>

          <Reveal delay={110}>
            <Link href={href(locale, routes.studioIdeas)} className={cn(board, "bg-surface shadow-soft")}>
              <div className="flex flex-wrap gap-2">
                {[...studio.ideas.fresh.slice(0, 4), ...studio.ideas.next.slice(0, 5)].map((idea, i) => (
                  <span key={idea.title} className={cn("chip", i % 3 === 0 && "!bg-accent !text-on-accent !shadow-none", i % 3 === 1 && "!bg-tint !shadow-none")}>
                    {idea.title}
                  </span>
                ))}
              </div>
              <div>
                <span className="t-num text-[0.95rem] text-accent">04</span>
                <h2 className="t-h2 mt-2 text-ink">{s.boards.ideas.title}</h2>
                <p className="mt-3 max-w-md text-[1.05rem] text-ink-soft">{s.boards.ideas.text}</p>
                {cta(s.boards.ideas.cta)}
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* how to use it */}
      <section className="bg-tint py-24">
        <div className="container-x">
          <SectionHead eyebrow={s.eyebrow} title={s.howTitle} />
          <ol className="mt-12 grid grid-cols-3 gap-5">
            {s.how.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 110} className="rounded-card bg-surface p-8 shadow-soft">
                <span className="t-num text-[3.4rem] leading-none text-accent">{i + 1}</span>
                <h3 className="t-h3 mt-6 text-ink">{step.title}</h3>
                <p className="mt-3 text-[1rem] leading-snug text-ink-soft">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* kept / new */}
      <section className="py-24">
        <div className="container-x grid grid-cols-2 gap-5">
          <Reveal className="rounded-card bg-surface p-9 shadow-soft">
            <h2 className="t-h3 text-ink">{s.keptTitle}</h2>
            <ul className="mt-7 space-y-4">
              {s.kept.map((item) => (
                <li key={item} className="flex gap-4 text-[1.04rem] font-medium leading-snug text-ink">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                    <Check aria-hidden strokeWidth={3} className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={110} className="tone-brand rounded-card p-9">
            <h2 className="t-h3">{s.newTitle}</h2>
            <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4">
              {s.fresh.map((item) => (
                <li key={item} className="flex gap-3 text-[1rem] font-medium leading-snug">
                  <Sparkles aria-hidden strokeWidth={1.8} className="mt-0.5 size-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* sample data + photo credits */}
      <section id="credits" className="scroll-mt-28 pb-32">
        <div className="container-x">
          <Reveal className="flex items-start gap-5 rounded-card bg-tint p-7">
            <span className="mt-1.5 size-2.5 shrink-0 animate-blink rounded-full bg-accent" />
            <div>
              <h2 className="t-h4 text-ink">{s.demoTitle}</h2>
              <p className="mt-1.5 text-[1rem] text-ink-soft">{s.demoText}</p>
            </div>
          </Reveal>
          <div className="mt-16">
            <SectionHead eyebrow={t.footer.credits} title={s.creditsTitle} lead={s.creditsLead} className="[&_h2]:!text-[clamp(1.8rem,1.2rem+1.6vw,2.8rem)]" />
            <ul className="mt-10 grid grid-cols-3 gap-x-8 gap-y-3 text-[0.86rem]" dir="ltr">
              {Object.values(photos).map((photo, i) => (
                <li key={photo.src} className="flex items-baseline gap-3 border-b border-line pb-3">
                  <span className="t-num w-6 shrink-0 text-accent">{pad2(i + 1)}</span>
                  <span className="min-w-0">
                    <a href={photo.source} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5 font-semibold text-ink">
                      {photo.place}
                    </a>
                    <span className="block truncate text-muted">
                      {photo.author} · {photo.licence}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
