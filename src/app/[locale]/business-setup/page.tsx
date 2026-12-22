import type { Metadata } from "next";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { SetupPlanner } from "@/components/forms/SetupPlanner";
import { Reveal } from "@/components/motion/Reveal";
import { CardLink, CtaBand, FaqSection, PartnersSection, SetupSection } from "@/components/sections/Home";
import { ButtonLink } from "@/components/ui/Button";
import { PageBody, PageHero, SectionHeading } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Text";
import { getArticles } from "@/content/articles";
import { getPracticeAreas } from "@/content/practice";
import { insightHref, practiceHref, routes, site } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.setup, title: t.setup.meta.title, description: t.setup.meta.description, siteName: t.meta.name });
}

export default async function BusinessSetupPage() {
  const { locale, t } = await getI18n();
  const s = t.setup;
  const faq = t.faq.filter((_, i) => [2, 1, 6, 7].includes(i));
  const areas = getPracticeAreas(locale).filter((a) => ["corporate", "commercial", "tax"].includes(a.slug));
  const article = getArticles(locale)[0];

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={s.hero.eyebrow}
        title={s.hero.title}
        lead={s.hero.lead}
        image="/images/practice/commercial.webp"
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.setup }]}
      >
        <ButtonLink href="#planner">{t.cta.startPlanner}</ButtonLink>
        <ButtonLink href={href(locale, routes.contact)} variant="outline">
          {t.cta.consult}
        </ButtonLink>
      </PageHero>

      <PageBody>

      <SetupSection locale={locale} t={t} withPlannerCard={false} />

      {/* planner */}
      <section id="planner" className="scroll-mt-20 bg-sunken py-24 lg:py-36">
        <div className="container-x">
          <SectionHeading eyebrow={s.planner.eyebrow} title={s.planner.title} lead={s.planner.lead} />
          <Reveal delay={120} className="mt-12 lg:mt-16">
            <SetupPlanner
              locale={locale}
              p={s.planner}
              f={t.forms}
              labels={{ back: t.cta.back, next: t.cta.next }}
              channel={{ whatsapp: site.whatsapp, email: site.email }}
            />
          </Reveal>
        </div>
      </section>

      {/* further reading */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <Reveal>
            <Eyebrow>{t.cta.learnMore}</Eyebrow>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <Reveal as="li">
              <CardLink hrefTo={href(locale, insightHref(article.slug))} title={article.title} body={article.excerpt} meta={t.nav.insights} />
            </Reveal>
            {areas.map((area, i) => (
              <Reveal as="li" key={area.slug} delay={(i + 1) * 90}>
                <CardLink hrefTo={href(locale, practiceHref(area.slug))} title={area.title} body={area.short} meta={t.nav.expertise} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-sunken">
        <PartnersSection t={t} compact />
      </div>
      <FaqSection t={t} items={faq} />
      <CtaBand locale={locale} t={t} />
      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: t.nav.setup, path: routes.setup }])} />
      </PageBody>
    </PageShell>
  );
}
