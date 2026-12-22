import type { Metadata } from "next";
import Image from "next/image";
import { Mail } from "lucide-react";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxFrame } from "@/components/motion/Scroll";
import { CtaBand } from "@/components/sections/Home";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { LinkedInIcon } from "@/components/ui/Icons";
import { PageBody, PageHero, SectionHeading } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Text";
import { routes, site } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.team, title: t.team.meta.title, description: t.team.meta.description, siteName: t.meta.name });
}

export default async function TeamPage() {
  const { locale, t } = await getI18n();
  const c = t.team;
  const f = c.founder;

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: f.name,
    jobTitle: f.role,
    worksFor: { "@type": "LegalService", name: t.meta.legalName, url: site.url },
    knowsLanguage: ["ar", "en"],
    image: `${site.url}/images/team/mustafa-mahmoud.webp`,
  };

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.team }]}
      />

      <PageBody>

      {/* founder profile */}
      <section className="py-24 lg:py-36">
        <div className="container-x grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <div className="relative mx-auto w-[min(100%,21rem)] lg:mx-0">
                <div aria-hidden className="arch absolute inset-0 -translate-x-4 translate-y-4 border border-accent/50 rtl:translate-x-4" />
                <Reveal variant="arch" className="arch relative aspect-[4/5] bg-[#0c1b23]">
                  <ParallaxFrame className="absolute inset-0" travel={6}>
                    <Image src="/images/hero/columns-soft.webp" alt="" fill sizes="21rem" className="object-cover" />
                  </ParallaxFrame>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0c1b23] via-[#0c1b23]/40 to-transparent" />
                  <div className="absolute inset-0 grid place-items-center">
                    <Image
                      src="/images/team/mustafa-mahmoud.webp"
                      alt={f.name}
                      width={150}
                      height={150}
                      loading="eager"
                      className="size-[9.25rem] rounded-full border border-accent/60 object-cover shadow-soft"
                    />
                  </div>
                </Reveal>
              </div>
              <Reveal delay={150} className="mt-12 flex gap-2.5">
                <a
                  href={`mailto:${site.email}`}
                  aria-label={t.cta.email}
                  className="grid size-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent hover:text-accent"
                >
                  <Mail aria-hidden strokeWidth={1.5} className="size-[1.05rem]" />
                </a>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid size-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent hover:text-accent"
                >
                  <LinkedInIcon className="size-[1.05rem]" />
                </a>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow>{f.role}</Eyebrow>
            </Reveal>
            <Reveal as="h2" delay={60} className="t-h1 mt-5 text-ink">
              {f.name}
            </Reveal>

            <div className="mt-10 space-y-7">
              {f.bio.map((paragraph, i) => (
                <Reveal as="p" key={paragraph.slice(0, 24)} delay={i * 70} className={i === 0 ? "t-lead !text-ink" : "text-[1.05rem] leading-relaxed text-ink-soft lang-ar:leading-loose"}>
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <div className="mt-16 grid gap-x-12 gap-y-12 border-t border-line-strong pt-12 md:grid-cols-2">
              <div>
                <Reveal as="h3" className="t-label text-accent-ink">
                  {f.areasTitle}
                </Reveal>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {f.areas.map((area, i) => (
                    <Reveal as="li" key={area} delay={i * 45} className="rounded-full border border-line-strong px-4 py-2 text-[0.88rem] text-ink lang-ar:text-[0.95rem]">
                      {area}
                    </Reveal>
                  ))}
                </ul>
                <Reveal as="h3" className="t-label mt-12 text-accent-ink">
                  {f.languagesTitle}
                </Reveal>
                <Reveal as="p" delay={60} className="mt-4 font-display text-[1.6rem] text-ink lang-ar:font-semibold">
                  {f.languages.join(" · ")}
                </Reveal>
              </div>
              <div>
                <Reveal as="h3" className="t-label text-accent-ink">
                  {f.educationTitle}
                </Reveal>
                <ul className="mt-5">
                  {f.education.map((item, i) => (
                    <Reveal as="li" key={item.slice(0, 24)} delay={i * 60} className="border-b border-line py-4 text-[0.98rem] leading-relaxed text-ink-soft first:pt-1 lang-ar:leading-loose">
                      {item}
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* wider team */}
      <section className="bg-sunken py-24 lg:py-32">
        <div className="container-x grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={c.panel.eyebrow} title={c.panel.title} lead={c.panel.body} />
          </div>
          <Reveal delay={150} className="flex flex-col justify-end rounded-[1.5rem] border border-line bg-surface p-8 lg:col-span-5 lg:p-10">
            <h3 className="t-h3 text-ink">{c.join.title}</h3>
            <p className="mt-4 text-[1rem] leading-relaxed text-ink-soft">{c.join.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ButtonLink href={href(locale, routes.careers)} variant="solid">
                {t.nav.careers}
              </ButtonLink>
              <TextLink href={href(locale, routes.expertise)}>{t.cta.explore}</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand locale={locale} t={t} />
      <JsonLd data={person} />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: t.nav.team, path: routes.team }])} />
      </PageBody>
    </PageShell>
  );
}
