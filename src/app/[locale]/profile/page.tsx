import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { Counter } from "@/components/motion/Effects";
import { Reveal } from "@/components/motion/Reveal";
import { ChapterShell } from "@/components/sections/ChapterShell";
import { ButtonLink } from "@/components/ui/Button";
import { PracticeIcon } from "@/components/ui/Icons";
import { PageBody, PageHero } from "@/components/ui/Section";
import { Accent, Eyebrow, SplitWords } from "@/components/ui/Text";
import { getJurisdictions } from "@/content/network";
import { getPracticeAreas } from "@/content/practice";
import { networkHref, practiceHref, routes, site, whatsappLink } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { cn, pad2 } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.profile, title: t.profile.meta.title, description: t.profile.meta.description, siteName: t.meta.name });
}

function Chapter({ id, index, label, title, children }: { id: string; index: number; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32 border-t border-line py-16 first:border-t-0 first:pt-0 lg:py-24">
      <header className="flex items-end gap-5 lg:gap-8">
        <span
          aria-hidden
          className="sd-drift t-num shrink-0 text-[4.5rem] leading-[0.78] text-accent/85 lg:text-[7.5rem]"
          style={{ "--sd-y": "22px" } as CSSProperties}
        >
          {pad2(index)}
        </span>
        <div className="min-w-0 pb-1">
          <p className="t-label text-muted">
            {label} {pad2(index)}
          </p>
          <Reveal as="h2" variant="words" className="t-h2 mt-2 text-ink">
            <SplitWords text={title} />
          </Reveal>
        </div>
      </header>
      <div className="mt-10 lg:mt-14">{children}</div>
    </section>
  );
}

const chip = "rounded-full border border-line-strong px-4 py-2 text-[0.9rem] text-ink-soft transition-colors duration-300 hover:border-accent hover:text-ink lang-ar:text-[0.98rem]";
const statement = "font-display text-[clamp(1.45rem,1.15rem+1.2vw,2.15rem)] leading-[1.32] text-ink lang-ar:leading-[1.7] lang-ar:font-medium";
const body = "text-[1.05rem] leading-relaxed text-ink-soft lang-ar:leading-loose";

export default async function ProfilePage() {
  const { locale, t } = await getI18n();
  const p = t.profile;
  const a = t.about;
  const areas = getPracticeAreas(locale);
  const places = getJurisdictions(locale);
  const ids = ["vision", "mission", "principles", "who", "network", "provide", "approach", "structures", "sectors", "practice", "scope", "engagement", "contact"] as const;
  const chapters = ids.map((id) => ({ id, title: p.chapters[id] }));
  const n = (id: (typeof ids)[number]) => ids.indexOf(id) + 1;
  const stats = t.home.intro.stats.slice(0, 3);
  const office = t.offices.list;

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={p.hero.eyebrow}
        title={p.hero.title}
        lead={p.hero.lead}
        image="/images/hero/columns.webp"
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.about, path: routes.about }, { label: p.meta.title }]}
      >
        <ButtonLink href="#vision">{p.read}</ButtonLink>
        <ButtonLink href={site.profilePdf} variant="outline" icon="download" external>
          {p.download.button}
        </ButtonLink>
      </PageHero>

      <PageBody>

      <ChapterShell chapters={chapters} contents={p.contents}>
        <Chapter id="vision" index={n("vision")} label={p.chapterLabel} title={p.chapters.vision}>
          <Reveal as="p" className="t-label text-accent-ink">
            {a.vision.title}
          </Reveal>
          <Reveal as="p" delay={80} className={cn(statement, "mt-5 max-w-3xl")}>
            {a.vision.body}
          </Reveal>
        </Chapter>

        <Chapter id="mission" index={n("mission")} label={p.chapterLabel} title={p.chapters.mission}>
          <Reveal as="p" className="t-label text-accent-ink">
            {a.mission.title}
          </Reveal>
          <Reveal as="p" delay={80} className={cn(statement, "mt-5 max-w-3xl")}>
            {a.mission.body}
          </Reveal>
        </Chapter>

        <Chapter id="principles" index={n("principles")} label={p.chapterLabel} title={p.chapters.principles}>
          <ol>
            {a.values.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 60} className="group grid items-baseline gap-x-8 gap-y-2 border-t border-line py-6 last:border-b md:grid-cols-12">
                <span className="t-num text-[0.9rem] text-accent-ink md:col-span-1">{pad2(i + 1)}</span>
                <h3 className="t-h4 text-ink transition-transform duration-700 ease-expo group-hover:translate-x-2 md:col-span-5 rtl:group-hover:-translate-x-2">{item.title}</h3>
                <p className="text-[0.98rem] leading-relaxed text-ink-soft md:col-span-6 lang-ar:leading-loose">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </Chapter>

        <Chapter id="who" index={n("who")} label={p.chapterLabel} title={p.chapters.who}>
          <Reveal as="h3" className="t-h3 text-ink">
            <Accent text={p.who.title} />
          </Reveal>
          <Reveal as="p" delay={80} className={cn(body, "mt-5 max-w-3xl")}>
            {p.who.body}
          </Reveal>
          <Reveal as="p" delay={140} className={cn(body, "mt-5 max-w-3xl")}>
            {a.story.paragraphs[0]}
          </Reveal>
          <dl className="mt-12 grid grid-cols-3 border-y border-line-strong">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 100} className={cn("flex flex-col gap-2 py-7", i > 0 && "border-s border-line ps-5 lg:ps-8")}>
                <dd className="order-1 text-[clamp(2.4rem,1.6rem+3.4vw,4.5rem)] leading-none text-ink">
                  <Counter value={stat.value} suffix={stat.suffix} delay={150 + i * 160} />
                </dd>
                <dt className="order-2 text-[0.85rem] leading-snug text-muted lang-ar:text-[0.92rem]">{stat.label}</dt>
              </Reveal>
            ))}
          </dl>
        </Chapter>

        <Chapter id="network" index={n("network")} label={p.chapterLabel} title={p.chapters.network}>
          <Reveal as="p" className={cn(body, "max-w-3xl")}>
            {p.networkLead}
          </Reveal>
          <ul className="mt-10 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-9">
            {places.map((place, i) => (
              <Reveal as="li" key={place.slug} delay={i * 50}>
                <Link href={href(locale, networkHref(place.slug))} prefetch className="group block">
                  <div className={cn("arch relative aspect-[3/5] overflow-hidden border bg-surface", place.hq ? "border-accent" : "border-line")}>
                    <Image
                      src={place.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 7vw, (min-width: 640px) 18vw, 30vw"
                      className="object-cover transition-transform duration-[1.2s] ease-expo group-hover:scale-110"
                    />
                  </div>
                  <p className="mt-3 text-[0.9rem] font-medium leading-tight text-ink transition-colors group-hover:text-accent-ink lang-ar:text-[0.98rem]">{place.short}</p>
                  <p className={cn("mt-1 text-[0.68rem] uppercase tracking-[0.14em] lang-ar:text-[0.78rem]", place.hq ? "text-accent-ink" : "text-muted")}>
                    {place.hq ? t.home.network.hq : t.home.network.affiliate}
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Chapter>

        <Chapter id="provide" index={n("provide")} label={p.chapterLabel} title={p.chapters.provide}>
          <Reveal as="p" className={cn(statement, "max-w-3xl")}>
            {a.provide.body}
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-3">
            {a.provide.pillars.map((pillar, i) => (
              <Reveal as="li" key={pillar} delay={i * 80} className="rounded-full bg-ink px-5 py-2.5 text-[0.9rem] font-medium text-bg lang-ar:text-[0.98rem]">
                {pillar}
              </Reveal>
            ))}
          </ul>
          <Reveal as="p" delay={120} className={cn(body, "mt-8 max-w-3xl border-s-2 border-accent ps-6")}>
            {a.provide.note}
          </Reveal>
        </Chapter>

        <Chapter id="approach" index={n("approach")} label={p.chapterLabel} title={p.chapters.approach}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {a.approach.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 90} className={cn("rounded-[1.25rem] border border-line bg-surface p-7", i === a.approach.items.length - 1 && "sm:col-span-2")}>
                <span className="t-num text-[0.9rem] text-accent-ink">{pad2(i + 1)}</span>
                <h3 className="t-h4 mt-4 text-ink">{item.title}</h3>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </Chapter>

        <Chapter id="structures" index={n("structures")} label={p.chapterLabel} title={p.chapters.structures}>
          <Reveal as="p" className={cn(body, "max-w-3xl")}>
            {t.clients.hero.lead}
          </Reveal>
          <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
            {t.clients.structures.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 70} className="border-t border-line py-5">
                <h3 className="flex items-baseline gap-4 text-ink">
                  <span className="t-num text-[0.85rem] text-accent-ink">{pad2(i + 1)}</span>
                  <span className="t-h4">{item.title}</span>
                </h3>
                <p className="mt-2 ps-9 text-[0.94rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </Chapter>

        <Chapter id="sectors" index={n("sectors")} label={p.chapterLabel} title={p.chapters.sectors}>
          <Reveal as="p" className={cn(body, "max-w-3xl")}>
            {p.sectorsLead}
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {t.clients.sectors.items.map((sector, i) => (
              <Reveal as="li" key={sector} delay={(i % 10) * 35} className={chip}>
                {sector}
              </Reveal>
            ))}
          </ul>
        </Chapter>

        <Chapter id="practice" index={n("practice")} label={p.chapterLabel} title={p.chapters.practice}>
          <Reveal as="p" className={cn(body, "max-w-3xl")}>
            {p.practiceLead}
          </Reveal>
          <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
            {areas.map((area, i) => (
              <Reveal as="li" key={area.slug} delay={(i % 2) * 60} className="border-t border-line">
                <Link href={href(locale, practiceHref(area.slug))} prefetch className="group flex items-center gap-4 py-4">
                  <span className="t-num w-6 shrink-0 text-[0.85rem] text-accent-ink">{pad2(area.index)}</span>
                  <span className="flex-1 text-[1.02rem] text-ink transition-transform duration-500 ease-expo group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5">{area.title}</span>
                  <PracticeIcon name={area.icon} className="size-5 shrink-0 text-muted transition-colors duration-300 group-hover:text-accent" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </Chapter>

        <Chapter id="scope" index={n("scope")} label={p.chapterLabel} title={p.chapters.scope}>
          <ul className="flex flex-wrap gap-2.5">
            {t.expertise.scope.items.map((item, i) => (
              <Reveal as="li" key={item} delay={(i % 10) * 35} className={chip}>
                {item}
              </Reveal>
            ))}
          </ul>
        </Chapter>

        <Chapter id="engagement" index={n("engagement")} label={p.chapterLabel} title={p.chapters.engagement}>
          <Reveal as="p" className={cn(body, "max-w-3xl")}>
            {t.home.engagement.lead}
          </Reveal>
          <div className="mt-8 overflow-hidden rounded-[1.25rem] border border-line">
            <div className="hidden grid-cols-[1.2fr_1fr_1fr_1.6fr] gap-4 bg-sunken px-6 py-4 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-muted md:grid lang-ar:text-[0.85rem]">
              <span>{p.chapters.engagement}</span>
              <span>{t.engagement.rows.hours}</span>
              <span>{t.engagement.rows.timeframe}</span>
              <span>{t.engagement.rows.best}</span>
            </div>
            <ol>
              {t.engagement.modes.map((mode, i) => (
                <Reveal as="li" key={mode.name} delay={i * 60} className="grid gap-x-4 gap-y-1.5 border-t border-line px-6 py-5 first:border-t-0 md:grid-cols-[1.2fr_1fr_1fr_1.6fr] md:items-baseline md:first:border-t">
                  <h3 className="t-h4 text-ink">{mode.name}</h3>
                  <p className="text-[0.92rem] text-ink-soft">
                    <span className="text-muted md:hidden">{t.engagement.rows.hours}: </span>
                    {mode.hours}
                  </p>
                  <p className="text-[0.92rem] text-ink-soft">
                    <span className="text-muted md:hidden">{t.engagement.rows.timeframe}: </span>
                    {mode.timeframe}
                  </p>
                  <p className="text-[0.92rem] text-ink-soft">{mode.best}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal className="mt-5 flex flex-col gap-2 rounded-[1.25rem] border border-line p-6 sm:flex-row sm:items-center sm:gap-8">
            <p className="t-label shrink-0 text-accent-ink">{t.engagement.feesTitle}</p>
            <p className="text-[0.96rem] leading-relaxed text-ink-soft">{t.engagement.fees}</p>
          </Reveal>
        </Chapter>

        <Chapter id="contact" index={n("contact")} label={p.chapterLabel} title={p.chapters.contact}>
          <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            <ul className="space-y-5 text-[1.05rem] text-ink">
              <Reveal as="li">
                <a href={`tel:${site.phone}`} className="group flex items-center gap-4">
                  <Phone aria-hidden strokeWidth={1.4} className="size-5 shrink-0 text-accent" />
                  <bdi dir="ltr" className="link-underline pb-0.5">
                    {site.phoneDisplay}
                  </bdi>
                </a>
              </Reveal>
              <Reveal as="li" delay={60}>
                <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
                  <Mail aria-hidden strokeWidth={1.4} className="size-5 shrink-0 text-accent" />
                  <span className="link-underline pb-0.5">{site.email}</span>
                </a>
              </Reveal>
              <Reveal as="li" delay={120} className="flex items-center gap-4">
                <Globe aria-hidden strokeWidth={1.4} className="size-5 shrink-0 text-accent" />
                <span dir="ltr">www.lex-resolvo.com</span>
              </Reveal>
            </ul>
            <ul className="space-y-5">
              {office
                .filter((o) => o.map)
                .map((o, i) => (
                  <Reveal as="li" key={o.city} delay={i * 80} className="flex gap-4">
                    <MapPin aria-hidden strokeWidth={1.4} className="mt-1 size-5 shrink-0 text-accent" />
                    <address className="text-[0.98rem] not-italic leading-relaxed text-ink-soft">
                      <span className="block font-medium text-ink">{o.city}</span>
                      {o.lines.slice(0, 2).join(" · ")}
                    </address>
                  </Reveal>
                ))}
            </ul>
          </div>
          <Reveal delay={150} className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={href(locale, routes.contact)}>{t.cta.consult}</ButtonLink>
            <ButtonLink href={whatsappLink(t.cta.whatsappText)} variant="outline" external>
              {t.cta.whatsapp}
            </ButtonLink>
          </Reveal>
        </Chapter>
      </ChapterShell>

      {/* the document version */}
      <section className="surface-dark sheet isolate overflow-clip">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="lattice absolute inset-0 opacity-[0.06]" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_90%_at_85%_10%,rgb(62_116_150/0.25),transparent_60%)] rtl:bg-[radial-gradient(80%_90%_at_15%_10%,rgb(62_116_150/0.25),transparent_60%)]" />
        </div>
        <div className="container-x grid items-center gap-x-16 gap-y-10 py-24 lg:grid-cols-12 lg:py-36">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>{p.download.eyebrow}</Eyebrow>
            </Reveal>
            <div className="sd-zoom mt-6 origin-[0_50%] rtl:origin-[100%_50%]" style={{ "--sd-from": 0.9 } as CSSProperties}>
              <Reveal as="h2" variant="words" className="t-h1">
                <SplitWords text={p.download.title} />
              </Reveal>
            </div>
            <Reveal as="p" delay={120} className="t-lead mt-7 max-w-xl">
              {p.download.body}
            </Reveal>
          </div>
          <Reveal delay={200} className="lg:col-span-5">
            <a
              href={site.profilePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-6 rounded-[1.5rem] border border-line-strong bg-surface p-7 transition-[border-color,transform] duration-500 ease-expo hover:-translate-y-1.5 hover:border-accent lg:p-9"
            >
              <span className="grid h-24 w-[4.5rem] shrink-0 place-items-center rounded-lg border border-accent/60 bg-bg font-display text-[1.1rem] tracking-[0.12em] text-accent">PDF</span>
              <span className="min-w-0 flex-1">
                <span className="t-h4 block text-ink">{p.download.button}</span>
                <span className="mt-2 block text-[0.85rem] text-muted">{p.download.note}</span>
              </span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-5 rtl:-scale-x-100" />
              </span>
            </a>
            <p className="mt-6 font-display text-[1.5rem] leading-snug text-ink-soft lang-ar:font-medium">
              <Accent text={p.closing} />
            </p>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: t.nav.home, path: "/" },
          { name: t.nav.about, path: routes.about },
          { name: p.meta.title, path: routes.profile },
        ])}
      />
      </PageBody>
    </PageShell>
  );
}
