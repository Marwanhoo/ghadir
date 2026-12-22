import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { LogoDefs, LogoMark, LogoSlot } from "@/components/brand/Logos";
import { BOOT_SCRIPT, Intro, JsonLd, WhatsAppFab } from "@/components/layout/Chrome";
import { Footer } from "@/components/layout/Footer";
import { Header, type NavItem } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { StudioPanel } from "@/components/layout/StudioPanel";
import { CursorLabel } from "@/components/motion/Effects";
import { getDepartments } from "@/content/departments";
import { DEFAULT_IDENTITY, DEFAULT_LOGO, logoIds, type LogoId } from "@/content/identities";
import { photos } from "@/content/photos";
import { routes, site, whatsappLink } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { fontStackVars, fontVariables } from "@/lib/fonts";
import { dirOf, locales } from "@/lib/i18n";
import { organizationJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.siteTitle, template: t.meta.titleTemplate },
    description: t.meta.description,
    applicationName: t.meta.name,
    authors: [{ name: t.meta.legalName, url: site.url }],
    formatDetection: { telephone: false, address: false, email: false },
    manifest: "/manifest.webmanifest",
  };
}

export const viewport: Viewport = {
  themeColor: "#f4f7f9",
  colorScheme: "light",
};

export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
  const { locale, t } = await getI18n();

  const items: NavItem[] = [
    { label: t.nav.home, path: routes.home },
    { label: t.nav.services, path: routes.services, mega: true },
    { label: t.nav.how, path: routes.home, hash: "#how" },
    { label: t.nav.about, path: routes.about },
    { label: t.nav.insights, path: routes.insights },
    { label: t.nav.contact, path: routes.contact },
  ];
  const departments = getDepartments(locale).map((d) => ({ slug: d.slug, title: d.title, tagline: d.tagline, glyph: d.glyph, photo: photos[d.photo].src }));
  const marks = Object.fromEntries(logoIds.map((id) => [id, <LogoMark key={id} id={id} className="h-10 w-auto" />])) as Record<LogoId, ReactNode>;

  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      data-identity={DEFAULT_IDENTITY}
      data-logo={DEFAULT_LOGO}
      className={fontVariables}
      style={fontStackVars}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <noscript>
          <style>{`[data-reveal],[data-reveal] .w>span{opacity:1!important;transform:none!important;clip-path:none!important}[data-reveal] .stroke{stroke-dashoffset:0!important}`}</style>
        </noscript>
      </head>
      <body id="top">
        <a
          href="#main"
          className="sr-only z-[110] rounded-full bg-brand px-5 py-3 text-sm font-semibold text-on-brand focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {t.nav.skip}
        </a>
        <LogoDefs />
        <Intro />
        <SmoothScroll />
        <CursorLabel />
        <Header
          locale={locale}
          logo={<LogoSlot className="text-[0.92rem]" />}
          items={items}
          departments={departments}
          bookPath={routes.book}
          servicesPath={routes.services}
          labels={{ primary: t.nav.primaryLabel, language: t.nav.languageLabel, book: t.cta.book, megaLead: t.nav.megaLead, allServices: t.nav.allServices }}
        />
        <main id="main" className="relative z-10 bg-bg">
          {children}
        </main>
        <Footer locale={locale} t={t} />
        <WhatsAppFab href={whatsappLink(t.cta.whatsappText)} label={t.cta.whatsapp} />
        {site.studio && <StudioPanel locale={locale} marks={marks} labels={{ ...t.studio, close: t.nav.close }} />}
        <JsonLd data={organizationJsonLd(locale, t.meta.description)} />
      </body>
    </html>
  );
}
