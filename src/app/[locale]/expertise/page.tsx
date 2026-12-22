import type { Metadata } from "next";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand, EngagementSection, FaqSection } from "@/components/sections/Home";
import { PracticeIndex } from "@/components/sections/PracticeIndex";
import { ButtonLink } from "@/components/ui/Button";
import { PageBody, PageHero, SectionHeading } from "@/components/ui/Section";
import { getPracticeAreas } from "@/content/practice";
import { practiceHref, routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.expertise, title: t.expertise.meta.title, description: t.expertise.meta.description, siteName: t.meta.name });
}

export default async function ExpertisePage() {
  const { locale, t } = await getI18n();
  const e = t.expertise;
  const rows = getPracticeAreas(locale).map((a) => ({
    slug: a.slug,
    title: a.title,
    short: a.short,
    image: a.image,
    icon: a.icon,
    href: href(locale, practiceHref(a.slug)),
  }));

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={e.hero.eyebrow}
        title={e.hero.title}
        lead={e.hero.lead}
        image="/images/hero/counsel.webp"
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.expertise }]}
      >
        <ButtonLink href={href(locale, routes.contact)}>{t.cta.consult}</ButtonLink>
      </PageHero>

      <PageBody>

      <section className="py-24 lg:py-36">
        <div className="container-x">
          <Reveal as="h2" className="t-label text-muted">
            {e.indexTitle}
          </Reveal>
          <div className="mt-8">
            <PracticeIndex rows={rows} />
          </div>
        </div>
      </section>

      <section className="surface-dark relative overflow-hidden py-24 lg:py-36">
        <div aria-hidden className="lattice pointer-events-none absolute inset-0 opacity-[0.05]" />
        <div className="container-x relative grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={e.scope.eyebrow} title={e.scope.title} />
          </div>
          <ul className="flex flex-wrap content-start gap-3 lg:col-span-8 lg:pt-3">
            {e.scope.items.map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={(i % 8) * 45}
                className="rounded-full border border-line-strong px-5 py-2.5 text-[0.92rem] text-ink-soft transition-colors duration-300 hover:border-accent hover:text-ink lang-ar:text-[1rem]"
              >
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <EngagementSection t={t} />
      <FaqSection t={t} />
      <CtaBand locale={locale} t={t} title={e.detail.ctaTitle} body={e.detail.ctaBody} />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: t.nav.expertise, path: routes.expertise }])} />
      <JsonLd data={faqJsonLd(t.faq)} />
      </PageBody>
    </PageShell>
  );
}
