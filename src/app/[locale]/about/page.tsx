import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxFrame } from "@/components/motion/Scroll";
import { CtaBand, FounderSection } from "@/components/sections/Home";
import { ButtonLink } from "@/components/ui/Button";
import { StarMark } from "@/components/ui/Icons";
import { PageBody, PageHero, SectionHeading } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Text";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { pad2 } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.about, title: t.about.meta.title, description: t.about.meta.description, siteName: t.meta.name });
}

export default async function AboutPage() {
  const { locale, t } = await getI18n();
  const a = t.about;

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={a.hero.eyebrow}
        title={a.hero.title}
        lead={a.hero.lead}
        image="/images/hero/columns-soft.webp"
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.about }]}
      >
        <ButtonLink href={href(locale, routes.profile)} variant="outline">
          {t.cta.downloadProfile}
        </ButtonLink>
      </PageHero>

      <PageBody>

      {/* vision & mission */}
      <section className="py-24 lg:py-36">
        <div className="container-x">
          <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line lg:grid-cols-2">
          {[a.vision, a.mission].map((block, i) => (
            <Reveal key={block.label} delay={i * 140} className="relative bg-bg p-8 sm:p-12 lg:p-16">
              <span aria-hidden className="t-num absolute end-8 top-6 text-[5.5rem] leading-none text-line-strong/60 lg:end-12 lg:text-[7.5rem]">
                {pad2(i + 1)}
              </span>
              <Eyebrow>{block.label}</Eyebrow>
              <h2 className="t-h3 relative mt-7 max-w-md text-ink">{block.title}</h2>
              <p className="relative mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{block.body}</p>
            </Reveal>
          ))}
          </div>
        </div>
      </section>

      {/* foundation */}
      <section className="bg-sunken py-24 lg:py-36">
        <div className="container-x">
          <SectionHeading eyebrow={a.foundation.eyebrow} title={a.foundation.title} />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line md:grid-cols-3 lg:mt-20">
            {a.foundation.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 120} className="group bg-sunken p-8 transition-colors duration-500 hover:bg-surface lg:p-12">
                <div className="flex items-center justify-between">
                  <span className="t-num text-[1rem] text-accent-ink">{pad2(i + 1)}</span>
                  <StarMark className="size-6 text-accent/60 transition-transform duration-[1.2s] ease-expo group-hover:rotate-90" />
                </div>
                <h3 className="t-h2 mt-14 text-ink lg:mt-24">{item.title}</h3>
                <p className="mt-5 text-[1rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* story */}
      <section className="py-24 lg:py-36">
        <div className="container-x grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <SectionHeading eyebrow={a.story.eyebrow} title={a.story.title} />
              <div className="relative mt-12 hidden w-[min(100%,20rem)] lg:block">
                <div aria-hidden className="arch absolute inset-0 translate-x-4 translate-y-4 border border-accent/50 rtl:-translate-x-4" />
                <Reveal variant="arch" className="arch relative aspect-[4/5] bg-surface">
                  <ParallaxFrame className="absolute inset-0" travel={8}>
                    <Image src="/images/hero/columns-arch.webp" alt="" fill sizes="20rem" className="object-cover" />
                  </ParallaxFrame>
                  <span aria-hidden className="absolute inset-0 bg-[#1f3d49]/25 mix-blend-multiply" />
                </Reveal>
              </div>
            </div>
          </div>
          <div className="space-y-8 lg:col-span-7 lg:pt-4">
            {a.story.paragraphs.map((paragraph, i) => (
              <Reveal as="p" key={paragraph.slice(0, 24)} delay={i * 80} className={i === 0 ? "t-lead !text-ink" : "text-[1.05rem] leading-relaxed text-ink-soft lang-ar:leading-loose"}>
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* core principles */}
      <section className="surface-dark relative overflow-hidden py-24 lg:py-36">
        <div aria-hidden className="lattice pointer-events-none absolute inset-0 opacity-[0.05]" />
        <div className="container-x relative">
          <SectionHeading eyebrow={a.values.eyebrow} title={a.values.title} />
          <ol className="mt-14 lg:mt-20">
            {a.values.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 70} className="group grid items-baseline gap-x-10 gap-y-3 border-t border-line py-7 last:border-b md:grid-cols-12 lg:py-9">
                <span className="t-num text-[0.95rem] text-accent md:col-span-1">{pad2(i + 1)}</span>
                <h3 className="t-h3 text-ink transition-transform duration-700 ease-expo group-hover:translate-x-3 md:col-span-5 rtl:group-hover:-translate-x-3">{item.title}</h3>
                <p className="text-[1rem] leading-relaxed text-ink-soft md:col-span-6 lang-ar:leading-loose">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* approach */}
      <section className="py-24 lg:py-36">
        <div className="container-x">
          <SectionHeading eyebrow={a.approach.eyebrow} title={a.approach.title} lead={a.approach.lead} />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5">
            {a.approach.items.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 90}
                className="group flex flex-col rounded-[1.25rem] border border-line bg-surface p-7 transition-[transform,border-color] duration-500 ease-expo hover:-translate-y-1.5 hover:border-accent/60"
              >
                <span className="t-num text-[0.95rem] text-accent-ink">{pad2(i + 1)}</span>
                <h3 className="t-h4 mt-10 text-ink">{item.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* what we provide */}
      <section className="bg-sunken py-24 lg:py-36">
        <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={a.provide.eyebrow} title={a.provide.title} />
          </div>
          <div className="lg:col-span-6 lg:pt-12">
            <Reveal as="p" className="t-lead">
              {a.provide.body}
            </Reveal>
            <ul className="mt-9 flex flex-wrap gap-3">
              {a.provide.pillars.map((pillar, i) => (
                <Reveal as="li" key={pillar} delay={i * 90} className="rounded-full border border-line-strong px-5 py-2.5 text-[0.9rem] font-medium text-ink">
                  {pillar}
                </Reveal>
              ))}
            </ul>
            <Reveal as="p" delay={150} className="mt-9 border-s-2 border-accent ps-6 font-display text-[1.4rem] leading-snug text-ink lang-ar:text-[1.45rem] lang-ar:leading-relaxed lang-ar:font-medium">
              {a.provide.note}
            </Reveal>
            <Reveal delay={200} className="mt-10">
              <ButtonLink href={href(locale, routes.expertise)} variant="solid">
                {t.cta.explore}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      <FounderSection locale={locale} t={t} />
      <CtaBand locale={locale} t={t} />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: t.nav.about, path: routes.about }])} />
      </PageBody>
    </PageShell>
  );
}
