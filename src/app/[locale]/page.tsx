import type { Metadata } from "next";
import { PageShell } from "@/components/layout/Chrome";
import { Hero } from "@/components/home/Hero";
import {
  AppSection,
  ClosingSection,
  DepartmentsSection,
  EmiratesSection,
  HowSection,
  InsightsSection,
  NumbersBand,
  PartnersSection,
  StatementSection,
} from "@/components/home/Sections";
import { getDepartments } from "@/content/departments";
import { photos } from "@/content/photos";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: "/", title: t.meta.siteTitle, description: t.meta.description, siteName: t.meta.name, absoluteTitle: true });
}

export default async function HomePage() {
  const { locale, t } = await getI18n();
  const departments = getDepartments(locale).map((d) => ({ slug: d.slug, title: d.title, glyph: d.glyph }));
  return (
    <PageShell>
      <Hero
        locale={locale}
        copy={{ ...t.hero, today: t.book.time.today }}
        gate={t.gate}
        finder={{ ...t.finder, book: t.cta.bookShort }}
        departments={departments}
        bookPath={href(locale, routes.book)}
        pictures={{
          centre: photos["dubai-marina"].src,
          sides: [photos["fujairah-fort"].src, photos["mosque-arches"].src, photos["dubai-metro"].src, photos["dunes"].src],
        }}
      />
      <StatementSection t={t} />
      <DepartmentsSection locale={locale} t={t} />
      <HowSection locale={locale} t={t} />
      <EmiratesSection locale={locale} t={t} />
      <NumbersBand t={t} />
      <AppSection t={t} />
      <PartnersSection t={t} />
      <InsightsSection locale={locale} t={t} />
      <ClosingSection locale={locale} t={t} />
    </PageShell>
  );
}
