import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircleQuestion } from "lucide-react";
import { LocaleFlag } from "@/components/brand/Flags";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { ClosingSection, DepartmentCard, SectionHead } from "@/components/home/Sections";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { DeptGlyph } from "@/components/ui/Icons";
import { PageHead } from "@/components/ui/PageHead";
import { advisorsFor } from "@/content/booking";
import { departmentSlugs, getDepartments } from "@/content/departments";
import { bookHref, routes, serviceHref } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { cn, pad2 } from "@/lib/utils";

// Every URL of this route is prerendered (generateStaticParams) and its content depends entirely on the
// slug, so there is no slug-independent shell to share between links. Links to it use prefetch instead.
export const instant = false;

export function generateStaticParams() {
  return departmentSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const dept = getDepartments(locale).find((d) => d.slug === slug);
  if (!dept) return {};
  return pageMetadata({ locale, path: serviceHref(slug), title: dept.title, description: dept.summary, siteName: t.meta.name });
}

const tones = ["bg-b1 text-white", "bg-b2 text-white", "bg-b3 text-ink", "bg-b4 text-white"];

export default async function DepartmentPage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const departments = getDepartments(locale);
  const dept = departments.find((d) => d.slug === slug);
  if (!dept) notFound();

  const advisors = advisorsFor(dept.slug);
  const others = [1, 2, 3, 4].map((n) => departments[(dept.index - 1 + n) % departments.length]);

  return (
    <PageShell>
      <PageHead
        eyebrow={`${t.departments.eyebrow} · ${pad2(dept.index)} / ${pad2(departments.length)}`}
        title={dept.title}
        lead={dept.summary}
        photo={dept.photo}
        badge={
          <span className="grid size-24 animate-float place-items-center rounded-3xl bg-surface shadow-lift">
            <DeptGlyph name={dept.glyph} className="size-14" />
          </span>
        }
      >
        <ButtonLink href={href(locale, bookHref(dept.slug))}>{t.services.bookDept}</ButtonLink>
        <span className="chip !h-[3.4rem] !px-5 !text-[0.92rem]">{dept.tagline}</span>
      </PageHead>

      {/* what you can book */}
      <section className="relative z-10 bg-bg py-28">
        <div className="container-x grid grid-cols-12 gap-10">
          <div className="col-span-4">
            <div className="sticky top-[calc(var(--header-h)+2rem)]">
              <SectionHead eyebrow={t.nav.services} title={t.services.servicesTitle} />
            </div>
          </div>
          <ul className="col-span-8 border-t border-line">
            {dept.services.map((service, i) => (
              <Reveal as="li" key={service.id} delay={i * 60} className="group relative border-b border-line">
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 rounded-2xl bg-surface shadow-soft transition-transform duration-500 ease-expo group-hover:scale-y-100" />
                <div className="relative flex items-center gap-6 px-5 py-6">
                  <span className="t-num w-9 shrink-0 text-[1.05rem] text-accent">{pad2(i + 1)}</span>
                  <div className="flex-1">
                    <h3 className="t-h4 text-ink">{service.title}</h3>
                    <p className="mt-1 text-[0.95rem] text-muted">{service.note}</p>
                  </div>
                  <ButtonLink href={href(locale, bookHref(dept.slug, service.id))} size="sm" variant="ghost" className="opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                    {t.services.bookThis}
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* questions clients arrive with */}
      <section className="bg-tint py-28">
        <div className="container-x">
          <SectionHead eyebrow={t.departments.eyebrow} title={t.services.questionsTitle} />
          <div className="mt-14 grid grid-cols-3 gap-5">
            {dept.questions.map((question, i) => (
              <Reveal key={question} delay={i * 110} className="h-full">
                <Link
                  href={href(locale, bookHref(dept.slug))}
                  className="group flex h-full min-h-[17rem] flex-col justify-between rounded-card bg-surface p-8 shadow-soft transition-all duration-700 ease-expo hover:-translate-y-2 hover:shadow-lift"
                >
                  <MessageCircleQuestion aria-hidden strokeWidth={1.5} className="size-9 text-accent" />
                  <p className="t-h3 mt-10 text-ink">{question}</p>
                  <span className="mt-8 flex items-center gap-2 text-[0.9rem] font-semibold text-accent">
                    {t.cta.book}
                    <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* advisors — sample profiles */}
      <section className="py-28">
        <div className="container-x">
          <div className="flex items-end justify-between gap-8">
            <SectionHead eyebrow={t.about.teamTitle} title={t.services.advisorsTitle} />
            <Reveal delay={150}>
              <span className="chip">
                <span className="size-1.5 animate-blink rounded-full bg-accent" />
                {t.services.sampleProfiles}
              </span>
            </Reveal>
          </div>
          <div className="mt-12 grid grid-cols-4 gap-5">
            {advisors.map((advisor, i) => (
              <Reveal key={advisor.id} delay={i * 90} className="rounded-card bg-surface p-6 shadow-soft">
                <span className={cn("grid size-20 place-items-center rounded-full text-[1.4rem] font-semibold", tones[advisor.tone - 1])} dir="ltr">
                  {advisor.initials}
                </span>
                <h3 className="t-h4 mt-5 text-ink">{advisor.name[locale]}</h3>
                <p className="mt-1 text-[0.92rem] text-muted">{advisor.role[locale]}</p>
                <p className="mt-5 flex items-center gap-2 text-[0.8rem] font-medium text-ink-soft">
                  {t.services.speaks}
                  <span className="flex gap-1.5">
                    {advisor.languages.map((l) => (
                      <LocaleFlag key={l} locale={l} />
                    ))}
                  </span>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* other departments */}
      <section className="pb-32">
        <div className="container-x">
          <SectionHead eyebrow={t.departments.eyebrow} title={t.services.other} />
          <div className="mt-12 grid grid-cols-4 gap-5">
            {others.map((other, i) => (
              <DepartmentCard key={other.slug} locale={locale} t={t} dept={other} delay={i * 90} />
            ))}
          </div>
        </div>
      </section>

      <ClosingSection locale={locale} t={t} />
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: t.nav.home, path: "/" },
          { name: t.nav.services, path: routes.services },
          { name: dept.title, path: serviceHref(dept.slug) },
        ])}
      />
    </PageShell>
  );
}
