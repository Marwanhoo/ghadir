import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { ContactForm } from "@/components/forms/Forms";
import { Reveal } from "@/components/motion/Reveal";
import { FaqSection } from "@/components/sections/Home";
import { OfficeCards } from "@/components/sections/Offices";
import { ButtonLink } from "@/components/ui/Button";
import { PageBody, PageHero, SectionHeading } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Text";
import { getJurisdictions, networkSlugs } from "@/content/network";
import { getPracticeAreas } from "@/content/practice";
import { networkHref, routes, site } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { cn, fmt } from "@/lib/utils";

// Every URL of this route is prerendered (generateStaticParams), and its content depends entirely on the
// slug, so there is no slug-independent shell to share between links. Links to it use prefetch={true}
// instead, which loads the finished static page ahead of the click.
export const instant = false;

export function generateStaticParams() {
  return networkSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/network/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const j = getJurisdictions(locale).find((item) => item.slug === slug);
  if (!j) return {};
  return pageMetadata({ locale, path: networkHref(slug), title: fmt(t.network.metaTitle, { name: j.name }), description: j.paragraphs[0], siteName: t.meta.name });
}

export default async function JurisdictionPage({ params }: PageProps<"/[locale]/network/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const all = getJurisdictions(locale);
  const j = all.find((item) => item.slug === slug);
  if (!j) notFound();
  const n = t.network;
  const subjects = [t.nav.setup, ...getPracticeAreas(locale).map((a) => a.title)];
  const uaeFaq = t.faq.filter((_, i) => [0, 2, 4, 5, 6].includes(i));

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={j.hq ? n.eyebrowHq : n.eyebrowAffiliate}
        title={fmt(t.network.metaTitle, { name: `*${j.name}*` })}
        lead={j.lead}
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.offices, path: routes.offices }, { label: j.name }]}
        aside={
          <div className="relative hidden w-36 lg:block">
            <div aria-hidden className="arch absolute inset-0 translate-x-3 translate-y-3 border border-accent/50 rtl:-translate-x-3" />
            <div className="arch relative aspect-[9/16] bg-surface">
              <Image src={j.image} alt="" fill sizes="144px" loading="eager" className="ken-burns object-cover" />
            </div>
          </div>
        }
      >
        <ButtonLink href="#enquire">{t.cta.getInTouch}</ButtonLink>
      </PageHero>

      <PageBody>

      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={j.short} title={fmt(n.aboutTitle, { name: j.name })} size="h2" />
          </div>
          <div className="space-y-7 lg:col-span-8 lg:pt-10">
            {j.paragraphs.map((paragraph, i) => (
              <Reveal as="p" key={paragraph.slice(0, 24)} delay={i * 90} className={i === 0 ? "t-lead !text-ink" : "text-[1.05rem] leading-relaxed text-ink-soft lang-ar:leading-loose"}>
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {j.hq && (
        <section className="bg-sunken py-24 lg:py-32">
          <div className="container-x">
            <SectionHeading eyebrow={t.offices.hero.eyebrow} title={t.contact.officesTitle} />
            <div className="mt-12 lg:mt-16">
              <OfficeCards t={t} />
            </div>
          </div>
        </section>
      )}

      {/* enquiry */}
      <section id="enquire" className={cn("scroll-mt-24 py-24 lg:py-32", !j.hq && "bg-sunken")}>
        <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <SectionHeading eyebrow={t.contact.hero.eyebrow} title={n.contactTitle} lead={n.contactBody} />
            </div>
          </div>
          <Reveal delay={120} className="rounded-[1.5rem] border border-line bg-surface p-7 shadow-soft sm:p-10 lg:col-span-8 lg:p-14">
            <ContactForm locale={locale} f={t.forms} subjects={subjects} channel={{ whatsapp: site.whatsapp, email: site.email }} />
          </Reveal>
        </div>
      </section>

      {j.hq && <FaqSection t={t} items={uaeFaq} />}

      {/* other jurisdictions */}
      <section className="surface-dark relative overflow-hidden py-20 lg:py-28">
        <div aria-hidden className="lattice pointer-events-none absolute inset-0 opacity-[0.05]" />
        <div className="container-x relative">
          <Reveal>
            <Eyebrow>{n.other}</Eyebrow>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {all
              .filter((item) => item.slug !== j.slug)
              .map((item, i) => (
                <Reveal as="li" key={item.slug} delay={i * 60}>
                  <Link href={href(locale, networkHref(item.slug))} prefetch className="group block">
                    <div className="arch relative aspect-[3/5] overflow-hidden border border-line bg-surface">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 11vw, (min-width: 640px) 22vw, 45vw"
                        className="object-cover opacity-80 transition-[transform,opacity] duration-[1.2s] ease-expo group-hover:scale-110 group-hover:opacity-100"
                      />
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0c1b23] via-[#0c1b23]/20 to-transparent" />
                      <span className="absolute bottom-3 end-3 grid size-8 place-items-center rounded-full border border-white/30 text-white transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                        <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5 rtl:-scale-x-100" />
                      </span>
                    </div>
                    <p className="mt-4 font-display text-[1.2rem] leading-tight text-ink transition-colors group-hover:text-accent lang-ar:font-semibold">{item.short}</p>
                    <p className="t-label mt-1.5 text-muted">{item.hq ? t.home.network.hq : t.home.network.affiliate}</p>
                  </Link>
                </Reveal>
              ))}
          </ul>
        </div>
      </section>

      {j.hq && <JsonLd data={faqJsonLd(uaeFaq)} />}
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: t.nav.home, path: "/" },
          { name: t.nav.offices, path: routes.offices },
          { name: j.name, path: networkHref(j.slug) },
        ])}
      />
      </PageBody>
    </PageShell>
  );
}
