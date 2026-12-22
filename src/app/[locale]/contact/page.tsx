import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageShell } from "@/components/layout/Chrome";
import { OfficeCards, SectionHead, UaeMap } from "@/components/home/Sections";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { PageHead } from "@/components/ui/PageHead";
import { getDepartments } from "@/content/departments";
import { routes, site, whatsappLink } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { stripAccent } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.contact, title: t.contact.eyebrow, description: `${stripAccent(t.contact.title)} ${t.contact.lead}`, siteName: t.meta.name });
}

export default async function ContactPage() {
  const { locale, t } = await getI18n();
  const c = t.contact;
  const ways = [
    { label: c.phone, value: site.phoneDisplay, href: `tel:${site.phone}`, icon: <Phone aria-hidden strokeWidth={1.6} className="size-6" />, ltr: true },
    { label: c.whatsapp, value: site.phoneDisplay, href: whatsappLink(t.cta.whatsappText), icon: <WhatsAppIcon className="size-6" />, ltr: true },
    { label: c.email, value: site.email, href: `mailto:${site.email}`, icon: <Mail aria-hidden strokeWidth={1.6} className="size-6" />, ltr: true },
    { label: c.hours, value: c.hoursValue, href: null, icon: <Clock aria-hidden strokeWidth={1.6} className="size-6" />, ltr: false },
  ];
  return (
    <PageShell>
      <PageHead eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
        <ButtonLink href={href(locale, routes.book)}>{t.cta.book}</ButtonLink>
      </PageHead>

      <section className="pb-28">
        <div className="container-x grid grid-cols-12 items-start gap-8">
          <ul className="col-span-5 grid grid-cols-1 gap-4">
            {ways.map((way, i) => {
              const body = (
                <>
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-tint text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-on-accent">{way.icon}</span>
                  <span className="min-w-0">
                    <span className="t-label block text-muted">{way.label}</span>
                    <span className="t-h4 mt-1.5 block text-ink">{way.ltr ? <bdi dir="ltr">{way.value}</bdi> : way.value}</span>
                  </span>
                </>
              );
              const cls = "group flex items-center gap-5 rounded-card bg-surface p-6 shadow-soft transition-all duration-700 ease-expo";
              return (
                <Reveal as="li" key={way.label} delay={i * 80}>
                  {way.href ? (
                    <a href={way.href} {...(way.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${cls} hover:-translate-y-1 hover:shadow-lift`}>
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>
          <Reveal delay={150} className="col-span-7">
            <ContactForm
              locale={locale}
              t={c.form}
              phoneLabels={{ phoneCountry: t.book.details.phoneCountry, phoneSuggested: t.book.details.phoneSuggested, phoneAll: t.book.details.phoneAll }}
              departments={getDepartments(locale).map((d) => ({ slug: d.slug, title: d.title }))}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-tint py-28">
        <div className="container-x">
          <div className="grid grid-cols-12 items-center gap-10">
            <div className="col-span-5">
              <SectionHead eyebrow={t.emirates.eyebrow} title={t.emirates.title} lead={t.emirates.lead} />
            </div>
            <Reveal variant="scale" className="col-span-7">
              <UaeMap locale={locale} />
            </Reveal>
          </div>
          <div className="mt-16">
            <OfficeCards locale={locale} t={t} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
