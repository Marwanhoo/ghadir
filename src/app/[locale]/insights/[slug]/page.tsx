import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/Home";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { PageBody, PageHero } from "@/components/ui/Section";
import { articleSlugs, getArticle, type Block } from "@/content/articles";
import { insightHref, routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { formatDate, pad2 } from "@/lib/utils";

// Every URL of this route is prerendered (generateStaticParams), and its content depends entirely on the
// slug, so there is no slug-independent shell to share between links. Links to it use prefetch={true}
// instead, which loads the finished static page ahead of the click.
export const instant = false;

export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const article = getArticle(locale, slug);
  if (!article) return {};
  return pageMetadata({
    locale,
    path: insightHref(slug),
    title: article.title,
    description: article.excerpt,
    siteName: t.meta.name,
    type: "article",
    image: article.image,
  });
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "p":
      return <p key={i}>{block.text}</p>;
    case "h2":
      return <h2 key={i}>{block.text}</h2>;
    case "h3":
      return <h3 key={i}>{block.text}</h3>;
    case "ol":
      return (
        <ol key={i}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "zones":
      return (
        <div key={i} className="not-prose !mt-8 grid gap-4 sm:grid-cols-2">
          {block.items.map((zone, n) => (
            <Reveal key={zone.name} delay={(n % 2) * 80} className="rounded-2xl border border-line bg-surface p-6">
              <p className="flex items-baseline justify-between gap-3">
                <span className="t-num text-[0.85rem] text-accent-ink">{pad2(n + 1)}</span>
                {zone.abbr && (
                  <span className="t-label text-muted" dir="ltr">
                    {zone.abbr}
                  </span>
                )}
              </p>
              <h4 className="mt-3 font-display text-[1.35rem] leading-snug text-ink lang-ar:font-semibold">{zone.name}</h4>
              <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{zone.body}</p>
            </Reveal>
          ))}
        </div>
      );
    case "pairs":
      return (
        <dl key={i} className="!mt-6 border-t border-line">
          {block.items.map((pair) => (
            <div key={pair.name} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-5">
              <dt className="font-medium text-ink sm:col-span-2">{pair.name}</dt>
              <dd className="text-[0.96rem] sm:col-span-3">{pair.body}</dd>
            </div>
          ))}
        </dl>
      );
  }
}

export default async function ArticlePage({ params }: PageProps<"/[locale]/insights/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const article = getArticle(locale, slug);
  if (!article) notFound();
  const c = t.insights;

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={article.category}
        title={article.title}
        lead={article.excerpt}
        image={article.image}
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.insights, path: routes.insights }, { label: article.title }]}
      >
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.88rem] text-ink-soft">
          <span>
            {c.by} {c.author}
          </span>
          <span aria-hidden className="size-1 rotate-45 bg-accent/70" />
          <time dateTime={article.date}>{formatDate(locale, article.date)}</time>
          <span aria-hidden className="size-1 rotate-45 bg-accent/70" />
          <span>
            {article.minutes} {c.minutes}
          </span>
        </p>
      </PageHero>

      <PageBody>

      <article className="py-20 lg:py-28">
        <div className="container-narrow">
          <div className="prose-lex mx-auto max-w-[46rem]">{article.blocks.map(renderBlock)}</div>

          <div className="mx-auto mt-16 max-w-[46rem]">
            <Reveal className="rounded-[1.5rem] border border-line bg-surface p-8 lg:p-10">
              <h2 className="t-h3 text-ink">{t.home.setup.plannerTitle}</h2>
              <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">{t.home.setup.plannerBody}</p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <ButtonLink href={href(locale, `${routes.setup}#planner`)}>{t.cta.startPlanner}</ButtonLink>
                <TextLink href={href(locale, routes.contact)}>{t.cta.contactUs}</TextLink>
              </div>
            </Reveal>
            <p className="mt-8 border-s-2 border-line-strong ps-5 text-[0.85rem] leading-relaxed text-muted">{c.disclaimer}</p>
            <div className="mt-10">
              <TextLink href={href(locale, routes.insights)}>{t.cta.allInsights}</TextLink>
            </div>
          </div>
        </div>
      </article>

      <CtaBand locale={locale} t={t} />
      <JsonLd data={articleJsonLd(locale, article)} />
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: t.nav.home, path: "/" },
          { name: t.nav.insights, path: routes.insights },
          { name: article.title, path: insightHref(article.slug) },
        ])}
      />
      </PageBody>
    </PageShell>
  );
}
