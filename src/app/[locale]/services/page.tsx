import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/Chrome";
import { ClosingSection, NumbersBand } from "@/components/home/Sections";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { DeptGlyph } from "@/components/ui/Icons";
import { PageHead } from "@/components/ui/PageHead";
import { Photo } from "@/components/ui/Photo";
import { getDepartments } from "@/content/departments";
import { bookHref, routes, serviceHref } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { pad2, stripAccent } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: routes.services, title: stripAccent(t.services.title), description: t.services.lead, siteName: t.meta.name });
}

export default async function ServicesPage() {
  const { locale, t } = await getI18n();
  const departments = getDepartments(locale);
  return (
    <PageShell>
      <PageHead eyebrow={t.services.eyebrow} title={t.services.title} lead={t.services.lead} photo="louvre-light">
        <ButtonLink href={href(locale, routes.book)}>{t.cta.book}</ButtonLink>
      </PageHead>

      <section className="relative z-10 -mt-px bg-bg pb-32 pt-20">
        <div className="container-x grid grid-cols-2 gap-6">
          {departments.map((dept, i) => (
            <Reveal key={dept.slug} delay={(i % 2) * 110}>
              <article className="glyph-host group relative grid h-full grid-cols-5 gap-2 rounded-card bg-surface p-3 shadow-soft transition-all duration-700 ease-expo hover:-translate-y-1.5 hover:shadow-lift">
                <div className="arch relative col-span-2 min-h-[21rem] bg-sunken">
                  <Photo id={dept.photo} sizes="20vw" className="absolute inset-0" imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-110" />
                  <span className="t-num absolute bottom-4 start-5 text-[2.4rem] leading-none text-white drop-shadow">{pad2(dept.index)}</span>
                </div>
                <div className="col-span-3 flex flex-col p-5">
                  <span className="grid size-14 place-items-center rounded-2xl bg-tint">
                    <DeptGlyph name={dept.glyph} className="size-9" />
                  </span>
                  <h2 className="t-h3 mt-5 text-ink">
                    <Link href={href(locale, serviceHref(dept.slug))} prefetch className="after:absolute after:inset-0 after:content-['']">
                      {dept.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[1rem] leading-snug text-ink-soft">{dept.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {dept.services.slice(0, 4).map((service) => (
                      <li key={service.id} className="chip !bg-tint !shadow-none">
                        {service.title}
                      </li>
                    ))}
                    <li className="chip !bg-transparent">+{dept.services.length - 4}</li>
                  </ul>
                  <div className="relative z-10 mt-auto flex items-center gap-3 pt-7">
                    <ButtonLink href={href(locale, bookHref(dept.slug))} size="sm" variant="accent">
                      {t.cta.bookShort}
                    </ButtonLink>
                    <span className="flex items-center gap-1.5 text-[0.88rem] font-semibold text-ink">
                      {t.cta.open}
                      <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 text-accent transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <NumbersBand t={t} />
      <ClosingSection locale={locale} t={t} />
    </PageShell>
  );
}
