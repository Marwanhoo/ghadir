import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { ArticleCard, SectionHead } from "@/components/home/Sections";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { SplitWords } from "@/components/ui/Text";
import { getDepartments } from "@/content/departments";
import { articleSlugs, getArticles } from "@/content/insights";
import { photos } from "@/content/photos";
import { bookHref, insightHref, routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { fmt, formatDate } from "@/lib/utils";

// Every URL of this route is prerendered and depends entirely on the slug: links to it use prefetch.
export const instant = false;

export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const article = getArticles(locale).find((a) => a.slug === slug);
  if (!article) return {};
  return pageMetadata({ locale, path: insightHref(slug), title: article.title, description: article.excerpt, siteName: t.meta.name, type: "article", image: photos[article.photo].src });
}

export default async function ArticlePage({ params }: PageProps<"/[locale]/insights/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const articles = getArticles(locale);
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const departments = getDepartments(locale);
  const titles = Object.fromEntries(departments.map((d) => [d.slug, d.title]));
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

  return (
    <PageShell>
      <article>
        <header className="container-narrow pt-[calc(var(--header-h)+4rem)] text-center">
          <p className="enter flex items-center justify-center gap-3 text-[0.86rem] font-medium text-muted" style={d(80)}>
            <span className="chip !bg-tint !shadow-none">{titles[article.dept]}</span>
            <time dateTime={article.date}>{formatDate(locale, article.date)}</time>
            <span aria-hidden className="size-1 rounded-full bg-line-strong" />
            {fmt(t.insights.read, { n: article.minutes })}
          </p>
          <h1 className="t-h2 mt-7 text-ink">
            <SplitWords text={article.title} mode="enter" delay={160} />
          </h1>
          <p className="enter t-lead mx-auto mt-6 max-w-2xl" style={d(560)}>
            {article.excerpt}
          </p>
        </header>

        <div className="container-x mt-14">
          <div className="enter-arch" style={d(380)}>
            <Photo id={article.photo} sizes="92vw" priority className="aspect-[21/9] rounded-card" imgClassName="ken-burns" />
          </div>
        </div>

        <div className="container-narrow grid grid-cols-12 gap-10 py-20">
          <div className="prose-lex col-span-8">
            {article.body.map((paragraph, i) => (
              <Reveal as="p" key={paragraph.slice(0, 24)} delay={i * 60} className={i === 0 ? "!text-[1.3rem] !leading-[1.6] text-ink" : undefined}>
                {paragraph}
              </Reveal>
            ))}
            <p className="!mt-12 border-t border-line pt-6 text-[0.88rem] text-muted">{t.insights.disclaimer}</p>
          </div>
          <aside className="col-span-4">
            <Reveal className="sticky top-[calc(var(--header-h)+1.5rem)] space-y-4">
              <div className="rounded-card bg-tint p-6">
                <p className="t-label text-accent">{t.insights.points}</p>
                <ul className="mt-5 space-y-4">
                  {article.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.98rem] font-medium leading-snug text-ink">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                        <Check aria-hidden strokeWidth={3.2} className="size-3" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tone-brand rounded-card p-6">
                <p className="t-h4">{t.insights.askTitle}</p>
                <p className="mt-2 text-[0.92rem] text-ink-soft">{titles[article.dept]}</p>
                <ButtonLink href={href(locale, bookHref(article.dept))} size="sm" className="mt-6">
                  {t.cta.book}
                </ButtonLink>
              </div>
            </Reveal>
          </aside>
        </div>
      </article>

      <section className="pb-32">
        <div className="container-x">
          <SectionHead eyebrow={t.insights.eyebrow} title={t.insights.more} />
          <div className="mt-12 grid grid-cols-3 gap-8">
            {more.map((item, i) => (
              <ArticleCard key={item.slug} locale={locale} t={t} article={item} delay={i * 110} deptTitle={titles[item.dept]} />
            ))}
          </div>
        </div>
      </section>

      <JsonLd data={articleJsonLd(locale, { title: article.title, excerpt: article.excerpt, date: article.date, slug: article.slug, image: photos[article.photo].src })} />
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: t.nav.home, path: "/" },
          { name: t.nav.insights, path: routes.insights },
          { name: article.title, path: insightHref(article.slug) },
        ])}
      />
    </PageShell>
  );
}
