import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { LocaleFlag } from "@/components/brand/Flags";
import { LogoSlot } from "@/components/brand/Logos";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { getDepartments } from "@/content/departments";
import type { Dictionary } from "@/content/en";
import { offices, routes, serviceHref, site, whatsappLink } from "@/content/site";
import { href, localeMeta, locales, type Locale } from "@/lib/i18n";
import { fmt } from "@/lib/utils";

const social = [
  { name: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { name: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { name: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
];

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const departments = getDepartments(locale);
  const explore = [
    { label: t.nav.home, path: routes.home },
    { label: t.nav.services, path: routes.services },
    { label: t.nav.about, path: routes.about },
    { label: t.nav.insights, path: routes.insights },
    { label: t.nav.contact, path: routes.contact },
    { label: t.cta.book, path: routes.book },
  ];
  const heading = "t-label mb-5 text-muted";
  const link = "link-underline pb-0.5 text-ink-soft transition-colors duration-300 hover:text-ink";

  return (
    <footer className="tone-brand relative z-20 -mt-10 overflow-clip rounded-t-[2.5rem]">
      {/* an arcade of outlined arches, far end */}
      <div aria-hidden className="pointer-events-none absolute -bottom-10 end-[-4rem] flex items-end gap-5 opacity-[0.14]">
        {[22, 30, 38, 30, 22].map((h, i) => (
          <span key={i} className="block w-28 rounded-t-full border-2 border-ink" style={{ height: `${h}rem` }} />
        ))}
      </div>

      <div className="container-x relative pb-10 pt-20">
        <div className="flex flex-wrap items-end justify-between gap-10 border-b border-line pb-12">
          <div>
            <Link href={href(locale)} aria-label="Lex Resolvo" className="lg-hover inline-flex">
              <LogoSlot className="text-[1.5rem]" />
            </Link>
            <p className="mt-6 max-w-md font-accent text-[1.7rem] leading-snug text-ink [font-style:var(--accent-style)] lang-ar:font-display lang-ar:not-italic">
              {t.meta.tagline}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {social.map(({ name, href: url, Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="grid size-12 place-items-center rounded-full border border-line-strong text-ink transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-ink hover:bg-ink hover:text-bg"
              >
                <Icon className="size-[1.15rem]" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-10 py-14 text-[0.96rem]">
          <nav aria-label={t.footer.explore} className="col-span-2">
            <h2 className={heading}>{t.footer.explore}</h2>
            <ul className="space-y-3">
              {explore.map((item) => (
                <li key={item.path}>
                  <Link href={href(locale, item.path)} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.nav.services} className="col-span-4">
            <h2 className={heading}>{t.nav.services}</h2>
            <ul className="grid grid-cols-1 gap-y-3">
              {departments.map((dept) => (
                <li key={dept.slug}>
                  <Link href={href(locale, serviceHref(dept.slug))} prefetch className={link}>
                    {dept.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-3">
            <h2 className={heading}>{t.footer.offices}</h2>
            <ul className="space-y-5">
              {offices.map((office) => (
                <li key={office.id} className="flex gap-3">
                  <MapPin aria-hidden strokeWidth={1.7} className="mt-1 size-4 shrink-0 text-accent" />
                  <span>
                    <span className="block font-semibold text-ink">{office.city[locale]}</span>
                    <span className="block text-ink-soft">{office.address ? office.address[locale] : t.emirates.addressPending}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-3">
            <h2 className={heading}>{t.footer.reach}</h2>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${site.phone}`} className="group flex items-center gap-3 text-ink-soft transition-colors hover:text-ink">
                  <Phone aria-hidden strokeWidth={1.7} className="size-4 text-accent" />
                  <bdi dir="ltr">{site.phoneDisplay}</bdi>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-ink-soft transition-colors hover:text-ink">
                  <Mail aria-hidden strokeWidth={1.7} className="size-4 text-accent" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={whatsappLink(t.cta.whatsappText)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink-soft transition-colors hover:text-ink">
                  <WhatsAppIcon className="size-4 text-accent" />
                  {t.cta.whatsapp}
                </a>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              {locales.map((l) => (
                <a
                  key={l}
                  href={href(l)}
                  lang={l}
                  hrefLang={localeMeta[l].hreflang}
                  aria-current={l === locale ? "true" : undefined}
                  className="flex h-10 items-center gap-2 rounded-full border border-line-strong px-3.5 text-[0.86rem] font-semibold text-ink transition-colors duration-300 hover:border-ink aria-[current]:bg-ink aria-[current]:text-bg"
                >
                  <LocaleFlag locale={l} />
                  {localeMeta[l].name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-7 text-[0.84rem] text-muted">
          <p>{fmt(t.footer.rights, { year: 2026 })}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 animate-blink rounded-full bg-accent" />
              {t.footer.demoNote}
            </span>
            {site.studio && (
              <>
                <Link href={href(locale, `${routes.studio}#credits`)} className={link}>
                  {t.footer.credits}
                </Link>
                <Link href={href(locale, routes.studio)} className={link}>
                  {t.footer.studio}
                </Link>
              </>
            )}
            <a href="#top" className="flex items-center gap-1.5 text-ink-soft transition-colors hover:text-ink">
              {t.footer.top}
              <ArrowUp aria-hidden strokeWidth={2} className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
