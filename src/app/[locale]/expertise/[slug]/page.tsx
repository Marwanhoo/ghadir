import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { CardLink, CheckList, CtaBand } from "@/components/sections/Home";
import { ButtonLink } from "@/components/ui/Button";
import { PracticeIcon } from "@/components/ui/Icons";
import { PageBody, PageHero } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Text";
import { getPracticeArea, getPracticeAreas, practiceSlugs } from "@/content/practice";
import { practiceHref, routes, site } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { pad2 } from "@/lib/utils";

// Every URL of this route is prerendered (generateStaticParams), and its content depends entirely on the
// slug, so there is no slug-independent shell to share between links. Links to it use prefetch={true}
// instead, which loads the finished static page ahead of the click.
export const instant = false;

export function generateStaticParams() {
  return practiceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/expertise/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const area = getPracticeArea(locale, slug);
  if (!area) return {};
  return pageMetadata({ locale, path: practiceHref(slug), title: area.title, description: area.short, siteName: t.meta.name, image: area.image });
}

export default async function PracticeAreaPage({ params }: PageProps<"/[locale]/expertise/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const areas = getPracticeAreas(locale);
  const area = areas.find((a) => a.slug === slug);
  if (!area) notFound();

  const d = t.expertise.detail;
  const prev = areas[(area.index - 2 + areas.length) % areas.length];
  const next = areas[area.index % areas.length];
  const related = area.related.map((s) => areas.find((a) => a.slug === s)).filter((a) => a !== undefined);

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={`${d.index} · ${pad2(area.index)} ${d.of} ${areas.length}`}
        title={area.title}
        lead={area.short}
        image={area.image}
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.expertise, path: routes.expertise }, { label: area.title }]}
        aside={
          <span className="hidden size-28 place-items-center rounded-full border border-line-strong text-accent lg:grid">
            <PracticeIcon name={area.icon} className="size-11" />
          </span>
        }
      />

      <PageBody>

      <section className="py-20 lg:py-32">
        <div className="container-x grid gap-x-16 gap-y-14 lg:grid-cols-12">
          {/* main */}
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow>{d.overview}</Eyebrow>
            </Reveal>
            <div className="mt-8 space-y-7">
              {area.intro.map((paragraph, i) => (
                <Reveal as="p" key={paragraph.slice(0, 24)} delay={i * 80} className={i === 0 ? "t-lead !text-ink" : "text-[1.05rem] leading-relaxed text-ink-soft lang-ar:leading-loose"}>
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-16 lg:mt-20">
              <Eyebrow>{d.services}</Eyebrow>
            </Reveal>
            <CheckList items={area.services} columns={2} className="mt-6 border-t border-line" />

            {area.sections && area.sections.length > 0 && (
              <>
                <Reveal className="mt-16 lg:mt-20">
                  <Eyebrow>{d.focus}</Eyebrow>
                </Reveal>
                <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                  {area.sections.map((section, i) => (
                    <Reveal as="li" key={section.title} delay={(i % 2) * 90} className="rounded-[1.25rem] border border-line bg-surface p-7 lg:p-8">
                      <span className="t-num text-[0.9rem] text-accent-ink">{pad2(i + 1)}</span>
                      <h3 className="t-h4 mt-4 text-ink">{section.title}</h3>
                      <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{section.body}</p>
                    </Reveal>
                  ))}
                </ul>
              </>
            )}

            {area.clients && (
              <Reveal className="mt-16 rounded-[1.25rem] border border-line p-7 lg:mt-20 lg:p-9">
                <p className="t-label text-accent-ink">{d.clients}</p>
                <p className="mt-4 font-display text-[1.4rem] leading-snug text-ink lang-ar:text-[1.4rem] lang-ar:leading-relaxed lang-ar:font-medium">{area.clients}</p>
              </Reveal>
            )}
          </div>

          {/* aside */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <Reveal className="surface-dark relative overflow-hidden rounded-[1.5rem] p-8">
                <span aria-hidden className="lattice absolute inset-0 opacity-[0.07]" />
                <p className="t-eyebrow relative">{t.home.cta.eyebrow}</p>
                <p className="relative mt-5 font-display text-[1.75rem] leading-tight text-ink lang-ar:leading-snug lang-ar:font-semibold">{t.expertise.detail.ctaBody}</p>
                <div className="relative mt-8 flex flex-col gap-3">
                  <ButtonLink href={href(locale, routes.contact)}>{t.cta.consult}</ButtonLink>
                  <a href={`tel:${site.phone}`} className="link-underline self-start pb-0.5 text-[0.95rem] text-ink-soft">
                    <bdi dir="ltr">{site.phoneDisplay}</bdi>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={100} className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line">
                {[
                  { area: prev, label: t.cta.previous, Icon: ArrowLeft, align: "items-start text-start" },
                  { area: next, label: t.cta.next, Icon: ArrowRight, align: "items-end text-end" },
                ].map(({ area: target, label, Icon, align }) => (
                  <Link
                    key={target.slug}
                    href={href(locale, practiceHref(target.slug))}
                    prefetch
                    className={`group flex flex-col gap-3 bg-bg p-5 transition-colors duration-300 hover:bg-surface ${align}`}
                  >
                    <span className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted lang-ar:text-[0.85rem]">
                      {Icon === ArrowLeft && <Icon aria-hidden strokeWidth={1.5} className="size-3.5 rtl:-scale-x-100" />}
                      {label}
                      {Icon === ArrowRight && <Icon aria-hidden strokeWidth={1.5} className="size-3.5 rtl:-scale-x-100" />}
                    </span>
                    <span className="text-[0.95rem] font-medium leading-snug text-ink transition-colors group-hover:text-accent-ink">{target.title}</span>
                  </Link>
                ))}
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-sunken py-20 lg:py-28">
          <div className="container-x">
            <Reveal>
              <Eyebrow>{d.related}</Eyebrow>
            </Reveal>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {related.map((item, i) => (
                <Reveal as="li" key={item.slug} delay={i * 100}>
                  <CardLink hrefTo={href(locale, practiceHref(item.slug))} title={item.title} body={item.short} meta={pad2(item.index)} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand locale={locale} t={t} title={d.ctaTitle} body={d.ctaBody} />
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: t.nav.home, path: "/" },
          { name: t.nav.expertise, path: routes.expertise },
          { name: area.title, path: practiceHref(area.slug) },
        ])}
      />
      </PageBody>
    </PageShell>
  );
}
