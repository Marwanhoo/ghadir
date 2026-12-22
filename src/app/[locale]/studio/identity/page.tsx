import type { Metadata } from "next";
import { LogoSlot } from "@/components/brand/Logos";
import { PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { ApplyIdentityButton } from "@/components/studio/Controls";
import { StudioHead } from "@/components/studio/StudioNav";
import { DeptGlyph } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { Accent } from "@/components/ui/Text";
import { identities, type Identity } from "@/content/identities";
import { routes } from "@/content/site";
import { studioFor } from "@/content/studio";
import { getI18n } from "@/lib/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { pad2, stripAccent } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const s = studioFor(locale).identity;
  return { ...pageMetadata({ locale, path: routes.studioIdentity, title: s.eyebrow, description: stripAccent(s.title), siteName: t.meta.name }), robots: { index: false } };
}

/** Whether white or dark text reads better on a colour. */
function inkOn(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? "#14202a" : "#ffffff";
}

/** The direction written out as a token file, in the format of the brand kit the firm already uses. */
function tokenFile(identity: Identity): string {
  const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return [
    `/* Lex Resolvo — "${identity.name.en}" direction */`,
    ":root {",
    ...identity.palette.map((c) => `  --color-${slug(c.name)}: ${c.hex};${" ".repeat(Math.max(1, 14 - slug(c.name).length))}/* ${c.role.en} */`),
    `  --font-display: "${identity.type.display}";`,
    `  --font-text: "${identity.type.text.split(" · ")[0]}";`,
    `  --font-arabic: "${identity.type.arabicDisplay}", "${identity.type.arabicText}";`,
    "}",
  ].join("\n");
}

export default async function IdentityPage() {
  const { locale, t } = await getI18n();
  const s = studioFor(locale).identity;
  const sampleEn = studioFor("en").identity;
  const sampleAr = studioFor("ar").identity;
  const tile = "lg-hover grid h-52 place-items-center rounded-card";

  return (
    <PageShell>
      <StudioHead locale={locale} t={t} current="identity" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />

      <div className="container-x space-y-10 pb-32">
        {identities.map((identity, i) => (
          <Reveal key={identity.id}>
            {/* everything inside this sheet resolves its colours and typefaces from the direction it shows */}
            <section id={identity.id} data-identity={identity.id} className="scroll-mt-28 rounded-[2.5rem] bg-bg p-10 text-ink shadow-lift [font-family:var(--ff-text)]">
              <header className="flex items-start justify-between gap-10">
                <div>
                  <p className="t-num text-[1rem] text-accent">
                    {pad2(i + 1)} / {pad2(identities.length)}
                  </p>
                  <h2 className="t-h1 mt-3">{identity.name[locale]}</h2>
                  <p className="mt-4 font-accent text-[1.5rem] leading-snug text-accent [font-style:var(--accent-style)] lang-ar:font-display lang-ar:not-italic">{identity.mood[locale]}</p>
                  <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">{s.notes[identity.id]}</p>
                </div>
                <ApplyIdentityButton id={identity.id} labels={{ apply: s.apply, applied: s.applied }} />
              </header>

              {/* logo */}
              <p className="t-label mb-3 mt-12 text-muted">{s.logo}</p>
              <div className="grid grid-cols-3 gap-5">
                <div className={`${tile} bg-surface shadow-soft`}>
                  <LogoSlot className="text-[1.15rem]" />
                </div>
                <div className={`${tile} tone-brand`}>
                  <LogoSlot className="text-[1.15rem]" />
                </div>
                <div className={`${tile} logo-mono bg-tint text-ink`}>
                  <LogoSlot className="text-[1.15rem]" />
                </div>
              </div>

              <div className="mt-10 grid grid-cols-12 gap-5">
                {/* colours */}
                <div className="col-span-7">
                  <p className="t-label mb-3 text-muted">{s.colours}</p>
                  <div className="flex h-[21rem] overflow-hidden rounded-card shadow-soft" dir="ltr">
                    {identity.palette.map((colour) => (
                      <div
                        key={colour.hex}
                        className="group flex flex-1 flex-col justify-between p-4 transition-[flex-grow] duration-700 ease-expo hover:grow-[1.7]"
                        style={{ background: colour.hex, color: inkOn(colour.hex) }}
                      >
                        <span className="text-[0.74rem] font-semibold uppercase tracking-[0.08em] opacity-90">{colour.hex}</span>
                        <span>
                          <span className="block text-[0.95rem] font-semibold leading-tight">{colour.name}</span>
                          <span className="mt-1 block text-[0.72rem] opacity-75" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
                            {colour.role[locale]}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* type */}
                <div className="col-span-5">
                  <p className="t-label mb-3 text-muted">{s.type}</p>
                  <div className="flex h-[21rem] flex-col justify-between rounded-card bg-surface p-7 shadow-soft">
                    <div className="flex items-end justify-between gap-6" dir="ltr">
                      <span className="t-num text-[6.5rem] leading-[0.8]">Aa</span>
                      <span lang="ar" className="font-display text-[5rem] leading-[1] [font-weight:var(--dw-ar)]">
                        أب
                      </span>
                    </div>
                    <dl className="grid grid-cols-3 gap-4 text-[0.84rem]">
                      <div>
                        <dt className="text-muted">{s.display}</dt>
                        <dd className="mt-1 font-semibold" dir="ltr">
                          {identity.type.display}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-muted">{s.text}</dt>
                        <dd className="mt-1 font-semibold" dir="ltr">
                          {identity.type.text}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-muted">{s.arabic}</dt>
                        <dd className="mt-1 font-semibold" dir="ltr">
                          {identity.type.arabicDisplay}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>

              {/* in use */}
              <p className="t-label mb-3 mt-10 text-muted">{s.inUse}</p>
              <div className="grid grid-cols-12 gap-5">
                <div className="col-span-5 flex min-h-[22rem] flex-col justify-between rounded-card bg-surface p-8 shadow-soft">
                  <div>
                    <p className="t-h2" dir="ltr" lang="en">
                      <Accent text={sampleEn.sampleHeadline} />
                    </p>
                    <p className="t-h2 mt-2" dir="rtl" lang="ar">
                      <Accent text={sampleAr.sampleHeadline} />
                    </p>
                    <p className="mt-5 text-[1rem] text-ink-soft">{s.sampleBody}</p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <span className="btn btn--plain">
                      <span>{s.sampleButton}</span>
                    </span>
                    <span className="chip !bg-tint !shadow-none">{s.sampleChip}</span>
                  </div>
                </div>
                <div className="col-span-3">
                  <Photo id="dubai-marina" duotone sizes="22vw" className="h-full min-h-[22rem] rounded-t-full" />
                </div>
                <div className="tone-brand col-span-4 flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-card p-8">
                  <div className="glyph-host flex gap-3 [--g1:var(--c-on-brand)] [--g2:var(--c-spark)] [--g3:var(--c-b3)] [--g4:var(--c-b4)]">
                    {(["gate", "balance", "skyline", "shield"] as const).map((glyph) => (
                      <span key={glyph} className="grid size-16 place-items-center rounded-2xl bg-surface">
                        <DeptGlyph name={glyph} className="size-10" />
                      </span>
                    ))}
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="block h-24 w-12 rounded-t-full bg-accent" />
                    <span className="block h-36 w-12 rounded-t-full bg-ink" />
                    <span className="block size-12 rounded-full bg-b3" />
                    <span className="block size-12 bg-b4" />
                    <span className="ms-auto text-end">
                      <span className="t-num block text-[3.4rem] leading-none">48</span>
                      <span className="text-[0.84rem] text-ink-soft">{t.numbers.services}</span>
                    </span>
                  </div>
                </div>
              </div>

              <details className="group mt-8">
                <summary className="flex cursor-pointer list-none items-center gap-2 text-[0.86rem] font-semibold text-ink-soft">
                  <span className="grid size-6 place-items-center rounded-full bg-tint text-accent transition-transform duration-300 group-open:rotate-45">+</span>
                  {s.tokens}
                </summary>
                <pre dir="ltr" className="mt-4 overflow-x-auto rounded-2xl bg-brand p-6 text-[0.8rem] leading-relaxed text-on-brand">
                  {tokenFile(identity)}
                </pre>
              </details>
            </section>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
