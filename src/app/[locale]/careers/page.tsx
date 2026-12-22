import type { Metadata } from "next";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { CareersForm } from "@/components/forms/Forms";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { StarMark } from "@/components/ui/Icons";
import { PageBody, PageHero, SectionHeading } from "@/components/ui/Section";
import { routes, site } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { pad2 } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.careers, title: t.careers.meta.title, description: t.careers.meta.description, siteName: t.meta.name });
}

export default async function CareersPage() {
  const { locale, t } = await getI18n();
  const c = t.careers;

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        image="/images/practice/employment.webp"
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.careers }]}
      >
        <ButtonLink href="#apply">{t.cta.applyNow}</ButtonLink>
      </PageHero>

      <PageBody>

      <section className="py-24 lg:py-36">
        <div className="container-x grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            {c.paragraphs.map((paragraph, i) => (
              <Reveal as="p" key={paragraph.slice(0, 24)} delay={i * 90} className={i === 0 ? "t-lead !text-ink" : "text-[1.05rem] leading-relaxed text-ink-soft lang-ar:leading-loose"}>
                {paragraph}
              </Reveal>
            ))}
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 lg:col-span-6">
            {c.perks.map((perk, i) => (
              <Reveal as="li" key={perk.title} delay={i * 90} className="group bg-bg p-7 transition-colors duration-500 hover:bg-surface lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="t-num text-[0.95rem] text-accent-ink">{pad2(i + 1)}</span>
                  <StarMark className="size-5 text-accent/50 transition-transform duration-[1.2s] ease-expo group-hover:rotate-90" />
                </div>
                <h3 className="t-h4 mt-9 text-ink">{perk.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{perk.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 bg-sunken py-24 lg:py-36">
        <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <SectionHeading title={c.formTitle} lead={c.formLead} size="h2" />
            </div>
          </div>
          <Reveal delay={120} className="rounded-[1.5rem] border border-line bg-surface p-7 shadow-soft sm:p-10 lg:col-span-8 lg:p-14">
            <CareersForm locale={locale} f={t.forms} channel={{ whatsapp: site.whatsapp, email: site.email }} />
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: t.nav.careers, path: routes.careers }])} />
      </PageBody>
    </PageShell>
  );
}
