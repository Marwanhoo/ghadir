import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Banknote,
  BarChart3,
  CalendarDays,
  Check,
  CreditCard,
  Fingerprint,
  Languages,
  LayoutDashboard,
  Megaphone,
  MessageCircle,
  Monitor,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import { LogoSlot } from "@/components/brand/Logos";
import { PageShell } from "@/components/layout/Chrome";
import { AppHomeScreen, Phone, SectionHead } from "@/components/home/Sections";
import { Reveal } from "@/components/motion/Reveal";
import { StudioHead } from "@/components/studio/StudioNav";
import { routes } from "@/content/site";
import { studioFor } from "@/content/studio";
import { getI18n } from "@/lib/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { cn, pad2, stripAccent } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const s = studioFor(locale).plan;
  return { ...pageMetadata({ locale, path: routes.studioPlan, title: s.eyebrow, description: stripAccent(s.title), siteName: t.meta.name }), robots: { index: false } };
}

/** A browser window drawn in CSS, for the small website and admin previews. */
function Browser({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-surface shadow-lift ring-1 ring-line", className)} dir="ltr">
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-sunken px-3">
        <span className="size-2 rounded-full bg-[#ff6159]" />
        <span className="size-2 rounded-full bg-[#ffbd2e]" />
        <span className="size-2 rounded-full bg-[#28c941]" />
        <span className="ms-3 h-3 flex-1 rounded-full bg-surface" />
      </div>
      {children}
    </div>
  );
}

const uaeIcons = [Banknote, CalendarDays, Languages, CreditCard, MessageCircle, Fingerprint, ShieldCheck, Megaphone];
const roleIcons = [Users, MessageCircle, CalendarDays, BarChart3];
const statusTones = ["bg-sunken text-ink-soft", "bg-accent-soft text-accent", "bg-tint text-ink", "bg-brand text-on-brand", "bg-accent text-on-accent", "bg-sunken text-ink-soft"];

export default async function PlanPage() {
  const { locale, t } = await getI18n();
  const s = studioFor(locale).plan;
  const surfaces = [
    { ...s.surfaces.web, Icon: Monitor, now: true },
    { ...s.surfaces.app, Icon: Smartphone, now: false },
    { ...s.surfaces.admin, Icon: LayoutDashboard, now: false },
  ];
  const bars = [78, 52, 64, 38, 88, 46, 58, 30];

  return (
    <PageShell>
      <StudioHead locale={locale} t={t} current="plan" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />

      {/* three surfaces on one core */}
      <section className="pb-28">
        <div className="container-x">
          <div className="grid grid-cols-3 gap-5">
            {surfaces.map((surface, i) => (
              <Reveal key={surface.title} delay={i * 130} className="relative">
                <article className="flex h-full flex-col rounded-card bg-surface p-6 shadow-soft">
                  <div className="relative grid h-56 place-items-center overflow-hidden rounded-[calc(var(--r-card)*0.7)] bg-sunken">
                    {i === 0 && (
                      <Browser className="w-[78%]">
                        <div className="relative h-36 bg-bg px-4 pt-4">
                          <span className="mx-auto block h-2.5 w-28 rounded-full bg-ink/80" />
                          <span className="mx-auto mt-1.5 block h-1.5 w-20 rounded-full bg-muted/50" />
                          <div className="absolute inset-x-5 bottom-0 flex items-end justify-center gap-1.5">
                            {[36, 52, 70, 52, 36].map((h, n) => (
                              <span key={n} className={cn("block w-7 rounded-t-full", ["bg-b3", "bg-b2", "bg-b1", "bg-b2", "bg-b3"][n])} style={{ height: `${h}px` }} />
                            ))}
                          </div>
                        </div>
                      </Browser>
                    )}
                    {i === 1 && (
                      <div className="h-48 w-24 rounded-[1.3rem] bg-[#0b0f14] p-1.5 shadow-lift" dir="ltr">
                        <div className="flex size-full flex-col gap-1.5 rounded-[1rem] bg-bg p-2">
                          <span className="mt-2 block h-1.5 w-10 rounded-full bg-ink/70" />
                          <span className="block h-10 rounded-lg bg-brand" />
                          <span className="block h-8 rounded-lg bg-surface shadow-soft" />
                          <span className="block h-6 rounded-lg bg-surface shadow-soft" />
                          <span className="mt-auto flex justify-between px-1">
                            {[0, 1, 2, 3].map((n) => (
                              <span key={n} className={cn("size-2.5 rounded", n === 0 ? "bg-accent" : "bg-sunken")} />
                            ))}
                          </span>
                        </div>
                      </div>
                    )}
                    {i === 2 && (
                      <Browser className="w-[82%]">
                        <div className="flex h-36 bg-bg">
                          <div className="flex w-12 flex-col gap-1.5 bg-brand p-2">
                            {[0, 1, 2, 3, 4].map((n) => (
                              <span key={n} className={cn("h-1.5 rounded-full", n === 0 ? "bg-on-brand" : "bg-on-brand/30")} />
                            ))}
                          </div>
                          <div className="flex-1 p-2.5">
                            <div className="grid grid-cols-3 gap-1.5">
                              {[0, 1, 2].map((n) => (
                                <span key={n} className="h-8 rounded-md bg-surface shadow-soft" />
                              ))}
                            </div>
                            <div className="mt-2 flex h-14 items-end gap-1 rounded-md bg-surface p-1.5 shadow-soft">
                              {[40, 70, 55, 90, 60, 75].map((h, n) => (
                                <span key={n} className="flex-1 rounded-sm bg-accent" style={{ height: `${h}%` }} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </Browser>
                    )}
                    <span className={cn("chip absolute end-3 top-3 !shadow-none", surface.now ? "!bg-accent !text-on-accent" : "!bg-surface")}>
                      {surface.now && <span className="size-1.5 animate-blink rounded-full bg-on-accent" />}
                      {surface.tag}
                    </span>
                  </div>
                  <div className="mt-6 flex items-start gap-4 px-2 pb-2">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-tint text-accent">
                      <surface.Icon aria-hidden strokeWidth={1.7} className="size-6" />
                    </span>
                    <div>
                      <h2 className="t-h3 text-ink">{surface.title}</h2>
                      <p className="mt-1.5 text-[1rem] leading-snug text-ink-soft">{surface.text}</p>
                    </div>
                  </div>
                </article>
                {/* the line down to the shared core */}
                <span aria-hidden className="mx-auto block h-12 w-px bg-[repeating-linear-gradient(var(--line-strong)_0_6px,transparent_6px_12px)]" />
              </Reveal>
            ))}
          </div>
          <Reveal className="tone-brand flex items-center justify-between gap-10 rounded-card px-10 py-8">
            <div className="flex items-center gap-5">
              <LogoSlot variant="mark" markClassName="h-12 w-auto" className="lg-hover" />
              <p className="t-h3">{s.surfaces.core}</p>
            </div>
            <ul className="flex flex-wrap justify-end gap-2.5">
              {s.surfaces.coreItems.map((item) => (
                <li key={item} className="chip !h-10 !bg-surface !px-4 !text-[0.86rem] !text-ink !shadow-none">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* who uses it */}
      <section className="bg-tint py-28">
        <div className="container-x">
          <SectionHead eyebrow={s.eyebrow} title={s.rolesTitle} />
          <div className="mt-14 grid grid-cols-4 gap-5">
            {s.roles.map((role, i) => {
              const Icon = roleIcons[i];
              return (
                <Reveal key={role.title} delay={i * 100} className="flex flex-col rounded-card bg-surface p-7 shadow-soft">
                  <span className={cn("grid size-14 place-items-center rounded-2xl", ["bg-b1 text-white", "bg-b2 text-white", "bg-b3 text-ink", "bg-b4 text-white"][i])}>
                    <Icon aria-hidden strokeWidth={1.7} className="size-6" />
                  </span>
                  <h3 className="t-h3 mt-6 text-ink">{role.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{role.text}</p>
                  <ul className="mt-6 space-y-3 border-t border-line pt-6">
                    {role.can.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.96rem] font-medium leading-snug text-ink">
                        <Check aria-hidden strokeWidth={3} className="mt-1 size-3.5 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* one booking, start to finish */}
      <section className="py-28">
        <div className="container-x">
          <SectionHead eyebrow={s.eyebrow} title={s.journeyTitle} />
          <div className="relative mt-16">
            <Reveal variant="line" className="absolute inset-x-0 top-6 h-[2px] bg-accent" />
            <ol className="relative grid grid-cols-8 gap-4">
              {s.journey.map((step, i) => (
                <Reveal as="li" key={step.title} delay={150 + i * 90}>
                  <span className="grid size-12 place-items-center rounded-full bg-brand text-[0.95rem] font-semibold text-on-brand ring-8 ring-bg">{i + 1}</span>
                  <h3 className="t-h4 mt-5 text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-[0.88rem] leading-snug text-muted">{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={300} className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-3 rounded-card bg-surface p-6 shadow-soft">
            <span className="t-label me-3 text-muted">{s.statusesTitle}</span>
            {s.statuses.map((status, i) => (
              <span key={status} className="flex items-center gap-3">
                <span className={cn("flex h-9 items-center rounded-full px-4 text-[0.84rem] font-semibold", statusTones[i])}>{status}</span>
                {i < s.statuses.length - 1 && (
                  <span aria-hidden className="text-muted rtl:-scale-x-100">
                    →
                  </span>
                )}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* what gets built */}
      <section className="pb-28">
        <div className="container-x">
          <SectionHead eyebrow={s.eyebrow} title={s.modulesTitle} />
          <div className="mt-14 grid grid-cols-4 gap-5">
            {s.modules.map((module, i) => (
              <Reveal key={module.title} delay={i * 100} className={cn("flex flex-col rounded-card p-7", i === 0 ? "tone-brand" : "bg-surface shadow-soft")}>
                <span className="chip w-fit !bg-accent !text-on-accent !shadow-none">{module.tag}</span>
                <h3 className="t-h3 mt-6">{module.title}</h3>
                <ul className="mt-6 space-y-3">
                  {module.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.96rem] leading-snug text-ink-soft">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* the app and the admin panel, previewed */}
      <section className="bg-tint py-28">
        <div className="container-x">
          <SectionHead eyebrow={s.surfaces.admin.title} title={s.adminTitle} lead={s.adminLead} />
          <div className="mt-14 grid grid-cols-12 items-end gap-8">
            <Reveal className="col-span-9">
              <Browser>
                <div className="flex min-h-[31rem] bg-bg" dir={locale === "ar" ? "rtl" : "ltr"}>
                  <aside className="tone-brand w-52 shrink-0 p-5">
                    <LogoSlot variant="mark" markClassName="h-9 w-auto" />
                    <ul className="mt-8 space-y-1">
                      {s.admin.nav.map((item, i) => (
                        <li key={item} className={cn("flex h-10 items-center gap-3 rounded-xl px-3 text-[0.86rem] font-medium", i === 0 ? "bg-surface text-ink" : "text-ink-soft")}>
                          <span className={cn("size-1.5 rounded-full", i === 0 ? "bg-accent" : "bg-line-strong")} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </aside>
                  <div className="flex-1 p-6">
                    <div className="grid grid-cols-4 gap-3">
                      {s.admin.kpis.map((kpi, i) => (
                        <div key={kpi.label} className="rounded-2xl bg-surface p-4 shadow-soft">
                          <p className="text-[0.72rem] font-medium text-muted lang-ar:text-[0.8rem]">{kpi.label}</p>
                          <p className="t-num mt-2 text-[1.8rem] leading-none text-ink" dir="ltr">
                            {kpi.value}
                          </p>
                          <span className="mt-3 block h-1 overflow-hidden rounded-full bg-sunken">
                            <span className="block h-full rounded-full bg-accent" style={{ width: `${[72, 58, 24, 94][i]}%` }} />
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 grid grid-cols-5 gap-3">
                      <div className="col-span-3 rounded-2xl bg-surface p-4 shadow-soft">
                        <p className="text-[0.82rem] font-semibold text-ink">{s.admin.tableTitle}</p>
                        <table className="mt-3 w-full text-start text-[0.76rem] lang-ar:text-[0.84rem]">
                          <thead>
                            <tr className="text-muted">
                              {s.admin.cols.map((col) => (
                                <th key={col} className="pb-2 text-start font-medium">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {s.admin.rows.map((row, r) => (
                              <tr key={row[0]} className="border-t border-line">
                                {row.map((cell, c) => (
                                  <td key={c} className="py-2.5 pe-2 font-medium text-ink">
                                    {c === 4 ? <span className={cn("rounded-full px-2.5 py-1 text-[0.68rem] font-semibold lang-ar:text-[0.76rem]", statusTones[[1, 2, 3, 0][r]])}>{cell}</span> : c === 0 ? <bdi dir="ltr">{cell}</bdi> : cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="col-span-2 flex flex-col rounded-2xl bg-surface p-4 shadow-soft">
                        <p className="text-[0.82rem] font-semibold text-ink">{s.admin.chartTitle}</p>
                        <div className="mt-4 flex flex-1 items-end gap-2" dir="ltr">
                          {bars.map((h, i) => (
                            <span key={i} className="flex-1 origin-bottom animate-[wave_3.6s_ease-in-out_infinite] rounded-t-md bg-accent" style={{ height: `${h}%`, animationDelay: `${i * 0.2}s`, opacity: 0.45 + (h / 100) * 0.55 }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Browser>
            </Reveal>
            <Reveal delay={200} className="col-span-3 flex justify-center">
              <div dir="ltr" className="flex">
                <Phone className="origin-bottom scale-[0.86]">
                  <AppHomeScreen t={t} />
                </Phone>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* built for the UAE */}
      <section className="py-28">
        <div className="container-x">
          <SectionHead eyebrow={s.eyebrow} title={s.uaeTitle} />
          <div className="mt-14 grid grid-cols-4 gap-5">
            {s.uae.map((item, i) => {
              const Icon = uaeIcons[i];
              return (
                <Reveal key={item.title} delay={(i % 4) * 90} className="group rounded-card bg-surface p-6 shadow-soft transition-all duration-700 ease-expo hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-2xl bg-tint text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-on-accent">
                    <Icon aria-hidden strokeWidth={1.7} className="size-6" />
                  </span>
                  <h3 className="t-h4 mt-5 text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-snug text-muted">{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* the order of work */}
      <section className="bg-tint py-28">
        <div className="container-x">
          <SectionHead eyebrow={s.eyebrow} title={s.roadmapTitle} lead={s.roadmapNote} />
          <div className="relative mt-16">
            <Reveal variant="line" className="absolute inset-x-0 top-[0.7rem] h-[2px] bg-line-strong" />
            <ol className="relative grid grid-cols-5 gap-5">
              {s.roadmap.map((phase, i) => (
                <Reveal as="li" key={phase.tag} delay={150 + i * 110}>
                  <span className={cn("block size-6 rounded-full ring-8 ring-tint", i === 0 ? "bg-accent" : "bg-brand")}>{i === 0 && <span className="block size-full animate-pulse-ring rounded-full bg-accent" />}</span>
                  <div className={cn("mt-6 flex min-h-[19rem] flex-col rounded-card p-6", i === 0 ? "tone-brand" : "bg-surface shadow-soft")}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="t-label text-accent">{phase.tag}</span>
                      <span className="text-[0.8rem] font-semibold text-muted">{phase.duration ? `${phase.duration} ${s.weeks}` : s.ongoing}</span>
                    </div>
                    <h3 className="t-h3 mt-4">{phase.title}</h3>
                    <ul className="mt-5 space-y-2.5">
                      {phase.items.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[0.92rem] leading-snug text-ink-soft">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="t-num mt-auto pt-6 text-[2.6rem] leading-none opacity-20">{pad2(i)}</span>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* what we need, and what is under the hood */}
      <section className="py-28">
        <div className="container-x grid grid-cols-12 gap-5">
          <Reveal className="tone-brand col-span-5 rounded-card p-9">
            <h2 className="t-h2">{s.needTitle}</h2>
            <ul className="mt-9 space-y-4">
              {s.need.map((item, i) => (
                <li key={item} className="flex items-start gap-4 text-[1.04rem] font-medium leading-snug">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line-strong text-[0.74rem] text-ink-soft">{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="col-span-7">
            <Reveal delay={120}>
              <h2 className="t-h2 text-ink">{s.stackTitle}</h2>
              <p className="mt-3 text-[1.02rem] text-ink-soft">{s.stackLead}</p>
            </Reveal>
            <div className="mt-9 grid grid-cols-2 gap-5">
              {s.stack.map((item, i) => (
                <Reveal key={item.title} delay={160 + i * 90} className="rounded-card bg-surface p-6 shadow-soft">
                  <span className="t-num text-[0.95rem] text-accent">{pad2(i + 1)}</span>
                  <h3 className="t-h4 mt-3 text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.94rem] leading-snug text-muted">{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
