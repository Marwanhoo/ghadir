import type { Metadata } from "next";
import { Check, Lightbulb, Sparkles } from "lucide-react";
import { PageShell } from "@/components/layout/Chrome";
import { Reveal } from "@/components/motion/Reveal";
import { StudioHead } from "@/components/studio/StudioNav";
import { routes } from "@/content/site";
import { studioFor } from "@/content/studio";
import { getI18n } from "@/lib/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { cn, pad2, stripAccent } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const s = studioFor(locale).ideas;
  return { ...pageMetadata({ locale, path: routes.studioIdeas, title: s.eyebrow, description: stripAccent(s.title), siteName: t.meta.name }), robots: { index: false } };
}

export default async function IdeasPage() {
  const { locale, t } = await getI18n();
  const s = studioFor(locale).ideas;
  const groups = [
    { id: "kept", label: s.groups.kept, items: s.kept, Icon: Check, cols: "grid-cols-3", tone: "bg-surface shadow-soft" },
    { id: "fresh", label: s.groups.fresh, items: s.fresh, Icon: Sparkles, cols: "grid-cols-4", tone: "bg-tint" },
    { id: "next", label: s.groups.next, items: s.next, Icon: Lightbulb, cols: "grid-cols-5", tone: "bg-surface shadow-soft" },
  ] as const;

  return (
    <PageShell>
      <StudioHead locale={locale} t={t} current="ideas" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
      <div className="container-x space-y-20 pb-32">
        {groups.map((group, g) => (
          <section key={group.id}>
            <Reveal className="flex items-center gap-4">
              <span className={cn("grid size-12 place-items-center rounded-2xl", ["bg-b1 text-white", "bg-b2 text-white", "bg-b3 text-ink"][g])}>
                <group.Icon aria-hidden strokeWidth={2} className="size-5" />
              </span>
              <h2 className="t-h2 text-ink">{group.label}</h2>
              <span className="t-num ms-2 text-[1.4rem] text-muted">{pad2(group.items.length)}</span>
              <span aria-hidden className="ms-4 h-px flex-1 bg-line-strong" />
            </Reveal>
            <div className={cn("mt-9 grid gap-5", group.cols)}>
              {group.items.map((idea, i) => (
                <Reveal
                  key={idea.title}
                  delay={(i % 5) * 80}
                  className={cn("group flex min-h-[13.5rem] flex-col justify-between rounded-card p-6 transition-all duration-700 ease-expo hover:-translate-y-1.5 hover:shadow-lift", group.tone)}
                >
                  <span className="t-num text-[0.9rem] text-accent">{pad2(i + 1)}</span>
                  <div>
                    <h3 className="t-h4 text-ink">{idea.title}</h3>
                    <p className="mt-2.5 text-[0.93rem] leading-snug text-ink-soft">{idea.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
