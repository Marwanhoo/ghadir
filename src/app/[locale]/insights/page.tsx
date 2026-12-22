import type { Metadata } from "next";
import { PageShell } from "@/components/layout/Chrome";
import { ArticleCard, ClosingSection } from "@/components/home/Sections";
import { PageHead } from "@/components/ui/PageHead";
import { getDepartments } from "@/content/departments";
import { getArticles } from "@/content/insights";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.insights, title: t.insights.eyebrow, description: t.insights.lead, siteName: t.meta.name });
}

export default async function InsightsPage() {
  const { locale, t } = await getI18n();
  const articles = getArticles(locale);
  const titles = Object.fromEntries(getDepartments(locale).map((d) => [d.slug, d.title]));
  return (
    <PageShell>
      <PageHead eyebrow={t.insights.eyebrow} title={t.insights.title} lead={t.insights.lead}>
        <span className="chip">
          <span className="size-1.5 animate-blink rounded-full bg-accent" />
          {t.insights.disclaimer}
        </span>
      </PageHead>
      <section className="pb-32">
        <div className="container-x grid grid-cols-3 gap-x-8 gap-y-16">
          {articles.map((article, i) => (
            <ArticleCard key={article.slug} locale={locale} t={t} article={article} delay={(i % 3) * 110} deptTitle={titles[article.dept]} />
          ))}
        </div>
      </section>
      <ClosingSection locale={locale} t={t} />
    </PageShell>
  );
}
