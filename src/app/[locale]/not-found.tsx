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
    { label: t.nav.expertise, path: routes.expertise },
    { label: t.nav.about, path: routes.about },
    { label: t.nav.setup, path: routes.setup },
    { label: t.nav.contact, path: routes.contact },
  ];
  return (
    <section className="surface-dark relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_80%_10%,rgb(62_116_150/0.28),transparent_60%)]" />
        <div className="lattice absolute inset-0 opacity-[0.06]" />
      </div>
      <div className="container-x py-[calc(var(--header-h)+3rem)]">
        <p className="enter t-num text-[clamp(6rem,3rem+14vw,15rem)] leading-none text-accent/90" style={{ "--d": 100 } as React.CSSProperties}>
          {n.code}
        </p>
        <h1 className="t-h1 mt-4 max-w-3xl">
          <SplitWords text={n.title} mode="enter" delay={250} />
        </h1>
        <p className="enter t-lead mt-7 max-w-xl" style={{ "--d": 650 } as React.CSSProperties}>
          {n.body}
        </p>
        <div className="enter mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" style={{ "--d": 800 } as React.CSSProperties}>
          <ButtonLink href={href(locale)}>{t.cta.backHome}</ButtonLink>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[0.95rem] text-ink-soft">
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
