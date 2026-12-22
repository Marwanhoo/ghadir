import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Logo, Wordmark } from "@/components/brand/Logo";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/Icons";
import type { Dictionary } from "@/content/en";
import { routes, site, whatsappLink } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkCls =
  "link-underline inline pb-0.5 text-[0.95rem] text-ink-soft transition-colors duration-300 hover:text-ink lang-ar:text-[1rem]";

export async function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const year = await currentYear();
  const explore = [
    { label: t.nav.expertise, path: routes.expertise },
    { label: t.nav.setup, path: routes.setup },
    { label: t.nav.clients, path: routes.clients },
    { label: t.nav.insights, path: routes.insights },
    { label: t.nav.offices, path: routes.offices },
  ];
  const firm = [
    { label: t.nav.about, path: routes.about },
    { label: t.nav.team, path: routes.team },
    { label: t.nav.careers, path: routes.careers },
    { label: t.nav.contact, path: routes.contact },
  ];
  const social = [
    { label: "LinkedIn", url: site.social.linkedin, Icon: LinkedInIcon },
    { label: "Instagram", url: site.social.instagram, Icon: InstagramIcon },
    { label: "Facebook", url: site.social.facebook, Icon: FacebookIcon },
  ];

  return (
    <footer className="surface-dark relative overflow-hidden !bg-[var(--sunken)]">
      <div aria-hidden className="lattice pointer-events-none absolute inset-0 opacity-[0.045]" />
      <div aria-hidden className="hairline absolute inset-x-0 top-0" />

      <div className="container-x relative pt-[5.5rem] lg:pt-[8.5rem]">
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href={href(locale)} aria-label="Lex Resolvo" className="inline-block transition-opacity hover:opacity-80">
              <Logo className="h-24 w-auto" />
            </Link>
            <p className="mt-7 max-w-xs text-[0.95rem] leading-relaxed text-ink-soft">{t.footer.blurb}</p>
            <ul className="mt-7 flex gap-2.5">
              {social.map(({ label, url, Icon }) => (
                <li key={label}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-line text-ink-soft transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    <Icon className="size-[1.05rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={t.footer.explore} className="lg:col-span-2">
            <h2 className="t-label text-muted">{t.footer.explore}</h2>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.path}>
                  <Link href={href(locale, item.path)} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.firm} className="lg:col-span-2">
            <h2 className="t-label text-muted">{t.footer.firm}</h2>
            <ul className="mt-5 space-y-3">
              {firm.map((item) => (
                <li key={item.path}>
                  <Link href={href(locale, item.path)} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={href(locale, routes.profile)} className={linkCls}>
                  {t.cta.downloadProfile}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="t-label text-muted">{t.footer.reach}</h2>
            <ul className="mt-5 space-y-3.5 text-[0.95rem] text-ink-soft">
              <li>
                <a href={`tel:${site.phone}`} className="group flex items-center gap-3 transition-colors hover:text-ink">
                  <Phone aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-accent" />
                  <bdi dir="ltr">{site.phoneDisplay}</bdi>
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-ink">
                  <WhatsAppIcon className="size-4 shrink-0 text-accent" />
                  {t.cta.whatsapp}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-ink">
                  <Mail aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-accent" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin aria-hidden strokeWidth={1.5} className="mt-1 size-4 shrink-0 text-accent" />
                <span>
                  <span className="block text-ink">{t.footer.officesValue}</span>
                  {t.footer.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
            </ul>

            <div className="mt-9">
              <h2 className="font-display text-[1.35rem] leading-snug text-ink lang-ar:font-semibold">{t.footer.newsletterTitle}</h2>
              <p className="mt-1 text-[0.875rem] text-muted">{t.footer.newsletterBody}</p>
              <div className="mt-3">
                <NewsletterForm
                  locale={locale}
                  labels={{
                    placeholder: t.forms.newsletterPlaceholder,
                    subscribe: t.forms.subscribe,
                    success: t.forms.successNewsletter,
                    invalid: t.forms.invalidEmail,
                    error: t.forms.error,
                  }}
                />
              </div>
              <p className="mt-3 text-[0.75rem] text-muted">{t.footer.newsletterConsent}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-line py-7 text-[0.8rem] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {t.meta.legalName}. {t.footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              { label: t.footer.privacy, path: routes.privacy },
              { label: t.footer.terms, path: routes.terms },
              { label: t.footer.notice, path: routes.notice },
            ].map((item) => (
              <li key={item.path}>
                <Link href={href(locale, item.path)} className="transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-ink">
            {t.footer.backToTop}
            <ArrowUp aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5" />
          </a>
        </div>
        <p className="pb-8 text-[0.75rem] leading-relaxed text-muted/80">{t.footer.disclaimer}</p>
      </div>

      {/* oversized wordmark, set from the logo's own letterforms */}
      <Wordmark className="pointer-events-none relative -mb-[1.2%] block w-full px-(--gutter) opacity-[0.07]" />
    </footer>
  );
}
