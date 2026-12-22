import type { Metadata } from "next";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand, PartnersSection, ReviewsSection } from "@/components/sections/Home";
import { StarMark } from "@/components/ui/Icons";
import { Marquee, PageBody, PageHero, SectionHeading } from "@/components/ui/Section";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { pad2 } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.clients, title: t.clients.meta.title, description: t.clients.meta.description, siteName: t.meta.name });
}

export default async function ClientsPage() {
  const { locale, t } = await getI18n();
  const c = t.clients;
  const half = Math.ceil(c.sectors.items.length / 2);
  const rows = [c.sectors.items.slice(0, half), c.sectors.items.slice(half)];

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        image="/images/practice/corporate.webp"
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.clients }]}
      />

      <PageBody>

      {/* structures */}
      <section className="py-24 lg:py-36">
        <div className="container-x">
          <SectionHeading eyebrow={c.structures.eyebrow} title={c.structures.title} />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {c.structures.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 4) * 80} className="group bg-bg p-7 transition-colors duration-500 hover:bg-surface lg:p-9">
                <div className="flex items-center justify-between">
                  <span className="t-num text-[0.95rem] text-accent-ink">{pad2(i + 1)}</span>
                  <StarMark className="size-5 text-accent/50 transition-transform duration-[1.2s] ease-expo group-hover:rotate-90" />
                </div>
                <h3 className="t-h4 mt-12 text-ink">{item.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{item.body}</p>
              </Reveal>
            ))}
            <li aria-hidden className="lattice hidden bg-sunken opacity-70 lg:block" />
          </ul>
        </div>
      </section>

      {/* sectors */}
      <section className="surface-dark relative overflow-hidden py-24 lg:py-36">
        <div className="container-x">
          <SectionHeading eyebrow={c.sectors.eyebrow} title={c.sectors.title} />
        </div>
        <Reveal variant="fade" className="mt-14 space-y-4 lg:mt-20">
          {rows.map((row, r) => (
            <Marquee key={r} duration={70 + r * 12} reverse={r === 1}>
              <ul className="flex items-center">
                {row.map((sector) => (
                  <li key={sector} className="flex items-center whitespace-nowrap font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.6rem)] leading-[1.25] text-ink lang-ar:font-semibold lang-ar:leading-[1.6]">
                    <span className="px-6 lg:px-9">{sector}</span>
                    <StarMark className="size-5 shrink-0 text-accent lg:size-6" />
                  </li>
                ))}
              </ul>
            </Marquee>
          ))}
        </Reveal>
      </section>

      <ReviewsSection locale={locale} t={t} />
      <div className="bg-sunken">
        <PartnersSection t={t} compact />
      </div>
      <CtaBand locale={locale} t={t} />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: t.nav.clients, path: routes.clients }])} />
      </PageBody>
    </PageShell>
  );
}
