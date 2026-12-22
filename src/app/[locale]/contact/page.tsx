import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { ContactForm } from "@/components/forms/Forms";
import { Reveal } from "@/components/motion/Reveal";
import { OfficeCards } from "@/components/sections/Offices";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { PageBody, PageHero, SectionHeading } from "@/components/ui/Section";
import { getPracticeAreas } from "@/content/practice";
import { routes, site, whatsappLink } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.contact, title: t.contact.meta.title, description: t.contact.meta.description, siteName: t.meta.name });
}

export default async function ContactPage() {
  const { locale, t } = await getI18n();
  const c = t.contact;
  const subjects = [t.nav.setup, ...getPracticeAreas(locale).map((a) => a.title)];

  const channels = [
    { label: c.channels.call, value: site.phoneDisplay, url: `tel:${site.phone}`, Icon: Phone, ltr: true },
    { label: c.channels.whatsapp, value: c.channels.whatsappAction, url: whatsappLink(t.cta.whatsappText), Icon: WhatsAppIcon, ltr: false },
    { label: c.channels.email, value: site.email, url: `mailto:${site.email}`, Icon: Mail, ltr: true },
    { label: c.channels.visit, value: t.footer.officesValue, url: href(locale, routes.offices), Icon: MapPin, ltr: false },
  ];

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        crumbs={[{ label: t.nav.home, path: "/" }, { label: t.nav.contact }]}
      />

      <PageBody>

      <section className="py-20 lg:py-32">
        <div className="container-x grid gap-x-16 gap-y-14 lg:grid-cols-12">
          {/* channels */}
          <ul className="grid grid-cols-1 content-start gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {channels.map(({ label, value, url, Icon, ltr }, i) => (
              <Reveal as="li" key={label} delay={i * 90} className="min-w-0">
                <a
                  href={url}
                  {...(url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-5 rounded-[1.25rem] border border-line bg-surface p-6 transition-[transform,border-color] duration-500 ease-expo hover:-translate-y-1 hover:border-accent/70"
                >
                  <span className="grid size-13 shrink-0 place-items-center rounded-full border border-line text-accent transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                    <Icon aria-hidden strokeWidth={1.4} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="t-label block text-muted">{label}</span>
                    <span className="mt-1.5 block truncate font-display text-[1.45rem] leading-tight text-ink lang-ar:font-semibold">
                      {ltr ? <bdi dir="ltr">{value}</bdi> : value}
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>

          {/* form */}
          <Reveal delay={120} className="rounded-[1.5rem] border border-line bg-surface p-7 shadow-soft sm:p-10 lg:col-span-7 lg:p-14">
            <h2 className="t-h3 text-ink">{c.formTitle}</h2>
            <p className="mt-3 text-[1rem] text-ink-soft">{c.formLead}</p>
            <div className="mt-10">
              <ContactForm locale={locale} f={t.forms} subjects={subjects} channel={{ whatsapp: site.whatsapp, email: site.email }} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sunken py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow={t.offices.hero.eyebrow} title={c.officesTitle} />
          <div className="mt-12 lg:mt-16">
            <OfficeCards t={t} />
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: t.nav.contact, path: routes.contact }])} />
      </PageBody>
    </PageShell>
  );
}
