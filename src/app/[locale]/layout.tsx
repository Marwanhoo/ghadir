import type { Metadata, Viewport } from "next";
import "../globals.css";
import { LogoDefs } from "@/components/brand/Logo";
import { BOOT_SCRIPT, Intro, JsonLd, WhatsAppFab } from "@/components/layout/Chrome";
import { Footer } from "@/components/layout/Footer";
import { Header, type NavItem } from "@/components/layout/Header";
import { MobileDock } from "@/components/layout/MobileDock";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { RevealUnder } from "@/components/motion/StickyLayer";
import { getPracticeAreas } from "@/content/practice";
import { routes, site, whatsappLink } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { fontStackVars, fontVariables } from "@/lib/fonts";
import { dirOf, href, locales } from "@/lib/i18n";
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0c1b23" },
    { media: "(prefers-color-scheme: dark)", color: "#071118" },
  ],
  colorScheme: "light dark",
};

export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
  const { locale, t } = await getI18n();

  const items: NavItem[] = [
    { label: t.nav.about, path: routes.about },
    { label: t.nav.expertise, path: routes.expertise, mega: true },
    { label: t.nav.team, path: routes.team },
    { label: t.nav.clients, path: routes.clients },
    { label: t.nav.setup, path: routes.setup },
    { label: t.nav.insights, path: routes.insights },
    { label: t.nav.contact, path: routes.contact },
  ];
  const extra: NavItem[] = [
    { label: t.nav.offices, path: routes.offices },
    { label: t.nav.careers, path: routes.careers },
    { label: t.cta.downloadProfile, path: routes.profile },
  ];
  const practice = getPracticeAreas(locale).map(({ slug, title }) => ({ slug, title }));

  return (
    <html lang={locale} dir={dirOf(locale)} data-theme="light" className={fontVariables} style={fontStackVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <noscript>
          <style>{`[data-reveal],[data-reveal] .w>span,.scrub{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body id="top">
        <a
          href="#main"
          className="sr-only z-[110] rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {t.nav.skip}
        </a>
        <LogoDefs />
        <Intro />
        <SmoothScroll />
        <Header
          locale={locale}
          items={items}
          extra={extra}
          practice={practice}
          labels={{
            menu: t.nav.menu,
            close: t.nav.close,
            primary: t.nav.primaryLabel,
            language: t.nav.languageLabel,
            themeLight: t.nav.themeLight,
            themeDark: t.nav.themeDark,
            consult: t.cta.consult,
            allAreas: t.cta.allAreas,
            megaLead: t.cta.megaLead,
            whatsapp: t.cta.whatsapp,
          }}
          contact={{ phone: site.phone, phoneDisplay: site.phoneDisplay, email: site.email, whatsapp: whatsappLink(t.cta.whatsappText) }}
        />
        {/* The page is an opaque layer above the footer: as its last section scrolls away, the footer is revealed beneath. */}
        <main id="main" className="relative z-10 overflow-clip rounded-b-[1.5rem] bg-bg shadow-[0_30px_60px_-30px_rgb(0_0_0/0.55)] lg:rounded-b-[2.5rem]">
          {children}
        </main>
        {/* tucked under the page's rounded bottom edge, so its corners never show a gap */}
        <RevealUnder className="-mt-6 lg:-mt-10">
          <Footer locale={locale} t={t} />
        </RevealUnder>
        <WhatsAppFab href={whatsappLink(t.cta.whatsappText)} label={t.cta.whatsapp} />
        <MobileDock
          labels={{ call: t.cta.call, whatsapp: t.cta.whatsapp, consult: t.cta.consult, quick: t.footer.reach }}
          phone={site.phone}
          whatsapp={whatsappLink(t.cta.whatsappText)}
          consultHref={href(locale, routes.contact)}
        />
        <JsonLd data={organizationJsonLd(locale, t.meta.description)} />
      </body>
    </html>
  );
}
