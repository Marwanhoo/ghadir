import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { SplitWords } from "@/components/ui/Text";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";

export default async function NotFound() {
  const { locale, t } = await getI18n();
  const n = t.notFound;
  const links = [
    { label: t.nav.services, path: routes.services },
    { label: t.nav.about, path: routes.about },
    { label: t.nav.insights, path: routes.insights },
    { label: t.nav.contact, path: routes.contact },
  ];
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-clip pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center gap-6 opacity-70">
        {[14, 22, 30, 22, 14].map((h, i) => (
          <span key={i} className="enter-arch block w-40 rounded-t-full bg-tint" style={{ height: `${h}rem`, "--d": 200 + i * 90 } as React.CSSProperties} />
        ))}
      </div>
      <div className="container-x relative flex flex-col items-center pt-[calc(var(--header-h)+3rem)] text-center">
        <p className="enter t-num text-[clamp(7rem,3rem+14vw,15rem)] leading-none text-accent" style={{ "--d": 100 } as React.CSSProperties}>
          {n.code}
        </p>
        <h1 className="t-h1 mt-2">
          <SplitWords text={n.title} mode="enter" delay={250} />
        </h1>
        <p className="enter t-lead mt-6 max-w-xl" style={{ "--d": 650 } as React.CSSProperties}>
          {n.body}
        </p>
        <div className="enter mt-10 flex flex-col items-center gap-7" style={{ "--d": 800 } as React.CSSProperties}>
          <ButtonLink href={href(locale)}>{t.cta.backHome}</ButtonLink>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[0.98rem] font-medium text-ink-soft">
            {links.map((link) => (
              <li key={link.path}>
                <Link href={href(locale, link.path)} className="link-underline pb-0.5 transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
