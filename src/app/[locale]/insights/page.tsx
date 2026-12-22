import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/Home";
import { PageBody, PageHero } from "@/components/ui/Section";
import { getArticles } from "@/content/articles";
import { insightHref, routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.insights, title: t.insights.meta.title, description: t.insights.meta.description, siteName: t.meta.name });
}

export default async function InsightsPage() {
  const { locale, t } = await getI18n();
  const c = t.insights;
  const articles = getArticles(locale);

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.insights }]}
      />

      <PageBody>

      <section className="py-24 lg:py-36">
        <div className="container-x">
          <ul className="grid gap-8">
            {articles.map((article) => (
              <Reveal as="li" key={article.slug}>
                <Link
                  href={href(locale, insightHref(article.slug))}
                  prefetch
                  className="group grid overflow-hidden rounded-[1.5rem] border border-line bg-surface transition-[border-color,box-shadow] duration-500 hover:border-accent/60 hover:shadow-soft lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[26rem]">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-105"
                    />
                    <span aria-hidden className="absolute inset-0 bg-[#1f3d49]/25 mix-blend-multiply" />
                  </div>
                  <div className="flex flex-col justify-between gap-10 p-8 lg:col-span-6 lg:p-14">
                    <div>
                      <p className="t-label flex flex-wrap items-center gap-x-4 gap-y-1 text-accent-ink">
                        <span>{article.category}</span>
                        <span aria-hidden className="size-1 rotate-45 bg-accent/70" />
                        <time dateTime={article.date} className="text-muted">
                          {formatDate(locale, article.date)}
                        </time>
                      </p>
                      <h2 className="t-h2 mt-6 text-ink">{article.title}</h2>
                      <p className="t-lead mt-5">{article.excerpt}</p>
                    </div>
                    <span className="inline-flex items-center gap-3 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ink lang-ar:text-[0.95rem]">
                      {t.cta.readArticle}
                      <span className="grid size-10 place-items-center rounded-full border border-line transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                        <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 rtl:-scale-x-100" />
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Reveal as="p" className="mt-12 flex items-center gap-4 text-[0.95rem] text-muted">
            <span aria-hidden className="h-px w-10 bg-line-strong" />
            {c.soon}
          </Reveal>
        </div>
      </section>

      <CtaBand locale={locale} t={t} />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: t.nav.insights, path: routes.insights }])} />
      </PageBody>
    </PageShell>
  );
}
