import type { Metadata } from "next";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { CoverUnder } from "@/components/motion/StickyLayer";
import { Hero } from "@/components/sections/Hero";
import {
  CtaBand,
  EngagementSection,
  FaqSection,
  FounderSection,
  IntroSection,
  NetworkSection,
  PartnersSection,
  PracticeSection,
  ReviewsSection,
  SetupSection,
  WhySection,
} from "@/components/sections/Home";
import { getI18n } from "@/lib/dictionaries";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: "/", title: t.meta.siteTitle, description: t.meta.description, siteName: t.meta.name, absoluteTitle: true });
}

export default async function HomePage() {
  const { locale, t } = await getI18n();
  return (
    <PageShell>
      {/* the hero stays put while the first section slides over it, then both scroll away together */}
      <div className="relative">
        <CoverUnder>
          <Hero locale={locale} t={t} />
        </CoverUnder>
        <IntroSection locale={locale} t={t} />
      </div>
      <PracticeSection locale={locale} t={t} />
      <WhySection locale={locale} t={t} />
      <SetupSection locale={locale} t={t} sheet />
      <FounderSection locale={locale} t={t} />
      <ReviewsSection locale={locale} t={t} />
      <NetworkSection locale={locale} t={t} />
      <PartnersSection t={t} />
      <EngagementSection t={t} />
      <FaqSection t={t} />
      <CtaBand locale={locale} t={t} />
      <JsonLd data={faqJsonLd(t.faq)} />
    </PageShell>
  );
}
