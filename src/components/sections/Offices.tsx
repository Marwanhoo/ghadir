import { MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/Button";
import type { Dictionary } from "@/content/en";
import { pad2 } from "@/lib/utils";

/** The three UAE offices, as cards. */
export function OfficeCards({ t }: { t: Dictionary }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {t.offices.list.map((office, i) => (
        <Reveal
          as="li"
          key={office.city}
          delay={i * 110}
          className="group relative flex min-h-[19rem] flex-col overflow-hidden rounded-[1.5rem] border border-line bg-surface p-8 transition-[transform,border-color] duration-500 ease-expo hover:-translate-y-1.5 hover:border-accent/60 lg:p-10"
        >
          <span aria-hidden className="lattice absolute -end-12 -top-12 size-48 opacity-[0.14] [mask-image:radial-gradient(closest-side,black,transparent)]" />
          <div className="relative flex items-center justify-between">
            <span className="t-num text-[0.95rem] text-accent-ink">{pad2(i + 1)}</span>
            {office.tag ? (
              <span className="t-label rounded-full border border-accent/50 px-3 py-1 text-accent-ink">{office.tag}</span>
            ) : (
              <MapPin aria-hidden strokeWidth={1.3} className="size-5 text-accent" />
            )}
          </div>
          <h3 className="t-h2 relative mt-10 text-ink">{office.city}</h3>
          <address className="relative mt-5 flex-1 text-[0.98rem] not-italic leading-relaxed text-ink-soft lang-ar:leading-loose">
            {office.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          {office.map && (
            <div className="relative mt-8">
              <TextLink href={office.map}>{t.cta.directions}</TextLink>
            </div>
          )}
        </Reveal>
      ))}
    </ul>
  );
}
