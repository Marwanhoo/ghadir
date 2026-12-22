import type { Metadata } from "next";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { CtaBand, NetworkSection } from "@/components/sections/Home";
import { OfficeCards } from "@/components/sections/Offices";
import { PageBody, PageHero, SectionHeading } from "@/components/ui/Section";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.offices, title: t.offices.meta.title, description: t.offices.meta.description, siteName: t.meta.name });
}

export default async function OfficesPage() {
  const { locale, t } = await getI18n();
  const o = t.offices;
  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={o.hero.eyebrow}
        title={o.hero.title}
        lead={o.hero.lead}
        image="/images/practice/real-estate.webp"
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.offices }]}
      />

      <PageBody>
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow={t.home.network.hq} title={o.uaeTitle} />
          <div className="mt-12 lg:mt-16">
            <OfficeCards t={t} />
          </div>
        </div>
      </section>
      <NetworkSection locale={locale} t={t} />
      <CtaBand locale={locale} t={t} />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: t.nav.offices, path: routes.offices }])} />
      </PageBody>
    </PageShell>
  );
}
