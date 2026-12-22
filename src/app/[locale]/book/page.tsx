import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { PageShell } from "@/components/layout/Chrome";
import { SplitWords } from "@/components/ui/Text";
import { getDepartments } from "@/content/departments";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { stripAccent } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.book, title: t.book.eyebrow, description: stripAccent(t.book.title), siteName: t.meta.name });
}

export default async function BookPage() {
  const { locale, t } = await getI18n();
  const departments = getDepartments(locale).map((d) => ({ slug: d.slug, title: d.title, tagline: d.tagline, glyph: d.glyph, services: d.services }));
  return (
    <PageShell>
      <section className="relative overflow-clip pb-32 pt-[calc(var(--header-h)+3rem)]">
        <div aria-hidden className="pointer-events-none absolute -end-[10%] -top-[20%] size-[48vw] rounded-full bg-[radial-gradient(closest-side,var(--tint),transparent)]" />
        <div className="container-x relative">
          <p className="enter t-eyebrow flex items-center gap-3" style={{ "--d": 80 } as CSSProperties}>
            <span aria-hidden className="h-[2px] w-7 rounded-full bg-accent" />
            {t.book.eyebrow}
          </p>
          <h1 className="t-h2 mt-4 text-ink">
            <SplitWords text={t.book.title} mode="enter" delay={140} />
          </h1>
          <div className="enter mt-12" style={{ "--d": 420 } as CSSProperties}>
            <BookingWizard locale={locale} t={t.book} labels={{ next: t.cta.next, back: t.cta.back, home: t.cta.backHome }} departments={departments} homeHref={href(locale)} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
