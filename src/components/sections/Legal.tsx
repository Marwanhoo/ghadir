import { JsonLd, PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/Button";
import { PageBody, PageHero } from "@/components/ui/Section";
import type { Dictionary } from "@/content/en";
import { routes } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { breadcrumbJsonLd } from "@/lib/seo";
import { formatDate, pad2 } from "@/lib/utils";

type Doc = Dictionary["legal"]["privacy"] | Dictionary["legal"]["terms"] | Dictionary["legal"]["notice"];
type Section = { title: string; body?: string; items?: string[] };

/** Shared layout for the privacy policy, terms of use and legal notice. */
export function LegalPage({ locale, t, doc, path }: { locale: Locale; t: Dictionary; doc: Doc; path: string }) {
  const sections = doc.sections as Section[];
  const others = [
    { label: t.footer.privacy, path: routes.privacy },
    { label: t.footer.terms, path: routes.terms },
    { label: t.footer.notice, path: routes.notice },
  ].filter((item) => item.path !== path);

  return (
    <PageShell>
      <PageHero
        locale={locale}
        eyebrow={`${t.legal.updated} · ${formatDate(locale, doc.date)}`}
        title={doc.title}
        crumbs={[{ label: t.nav.home, path: "/" }, { label: doc.title }]}
      />

      <PageBody>
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav aria-label={doc.title} className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <ol className="hidden border-s border-line lg:block">
                {sections.map((section, i) => (
                  <li key={section.title}>
                    <a
                      href={`#s${i + 1}`}
                      className="-ms-px flex items-baseline gap-3 border-s border-transparent py-2 ps-5 text-[0.9rem] text-muted transition-colors hover:border-accent hover:text-ink"
                    >
                      <span className="t-num text-[0.78rem] text-accent-ink">{pad2(i + 1)}</span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
              <ul className="flex flex-wrap gap-x-8 gap-y-3 lg:mt-10 lg:flex-col">
                {others.map((item) => (
                  <li key={item.path}>
                    <TextLink href={href(locale, item.path)}>{item.label}</TextLink>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="lg:col-span-8">
            <Reveal as="p" className="t-lead !text-ink">
              {doc.intro}
            </Reveal>
            <div className="mt-12">
              {sections.map((section, i) => (
                <Reveal as="section" key={section.title} id={`s${i + 1}`} className="scroll-mt-28 border-t border-line py-9">
                  <h2 className="flex items-baseline gap-4">
                    <span className="t-num text-[0.95rem] text-accent-ink">{pad2(i + 1)}</span>
                    <span className="t-h4 text-ink">{section.title}</span>
                  </h2>
                  <div className="prose-lex mt-5 ps-10">
                    {section.body && <p>{section.body}</p>}
                    {section.items && (
                      <ul>
                        {section.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.nav.home, path: "/" }, { name: doc.title, path }])} />
      </PageBody>
    </PageShell>
  );
}
