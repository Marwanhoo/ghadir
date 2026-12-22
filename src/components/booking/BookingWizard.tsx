"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Building2, CalendarPlus, Check, CreditCard, FileUp, Phone, Smartphone, Video, Wallet } from "lucide-react";
import { LocaleFlag } from "@/components/brand/Flags";
import { LogoMark } from "@/components/brand/Logos";
import { PhoneField } from "@/components/forms/PhoneField";
import { DeptGlyph, WhatsAppIcon } from "@/components/ui/Icons";
import { Accent } from "@/components/ui/Text";
import {
  BOOKINGS_KEY,
  VAT_RATE,
  advisorsFor,
  bookingReference,
  formatMoney,
  modes,
  sessions,
  slotsFor,
  upcomingDays,
  type ModeId,
  type SessionId,
  type StoredBooking,
} from "@/content/booking";
import type { DeptGlyph as GlyphId } from "@/content/departments";
import type { Dictionary } from "@/content/en";
import { offices, whatsappLink } from "@/content/site";
import { localeMeta, locales, type Locale } from "@/lib/i18n";
import { cn, fmt, pad2 } from "@/lib/utils";
import { EMAIL_RE, isPhone } from "@/lib/validation";

type Dept = { slug: string; title: string; tagline: string; glyph: GlyphId; services: { id: string; title: string; note: string }[] };

type Props = {
  locale: Locale;
  t: Dictionary["book"];
  labels: { next: string; back: string; home: string };
  departments: Dept[];
  homeHref: string;
};

const EASE = [0.16, 1, 0.3, 1] as const;
const UNSURE = "unsure";
const ANY = "any";
const tones = ["bg-b1 text-white", "bg-b2 text-white", "bg-b3 text-ink", "bg-b4 text-white"];

/* Values that exist only in the browser. Read through useSyncExternalStore, so the server render and
   the first client render agree, and the page then settles on the real values. */
const never = () => () => {};
const readSearch = () => window.location.search;
let clock: Date | undefined;
const readNow = () => (clock ??= new Date());

type Pay = "card" | "apple" | "later";
type Errors = Partial<Record<"name" | "email" | "phone" | "consent", string>>;

/**
 * The consultation booking flow: department → service → format → time → details → confirm.
 * Everything here is a demonstration: availability is generated, nothing is sent and nothing is charged.
 * A confirmed booking is kept in localStorage so the future client space has something to show.
 */
export function BookingWizard({ locale, t, labels, departments, homeHref }: Props) {
  const search = useSyncExternalStore(never, readSearch, () => "");
  const now = useSyncExternalStore(never, readNow, () => null);

  // what the link asked for: /book?dept=…&service=…  or  /book?unsure=1
  const asked = useMemo(() => {
    const params = new URLSearchParams(search);
    const dept = departments.find((d) => d.slug === params.get("dept")) ?? null;
    const service = dept?.services.find((s) => s.id === params.get("service")) ?? null;
    const unsure = params.get("unsure") === "1";
    return { dept: dept?.slug ?? null, service: unsure ? UNSURE : (service?.id ?? null), step: unsure || service ? 2 : dept ? 1 : 0 };
  }, [search, departments]);

  const [stepChoice, setStep] = useState<number | null>(null);
  const [deptChoice, setDept] = useState<string | null | undefined>(undefined);
  const [serviceChoice, setService] = useState<string | null | undefined>(undefined);
  const [session, setSession] = useState<SessionId>("standard");
  const [mode, setMode] = useState<ModeId>("video");
  const [office, setOffice] = useState<string>(offices[0].id);
  const [advisor, setAdvisor] = useState<string>(ANY);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [language, setLanguage] = useState<Locale>(locale);
  const [details, setDetails] = useState({ name: "", company: "", email: "", brief: "", phone: "" });
  const [files, setFiles] = useState(0);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [pay, setPay] = useState<Pay>("card");
  const [done, setDone] = useState<StoredBooking | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const step = stepChoice ?? asked.step;
  const deptSlug = deptChoice !== undefined ? deptChoice : asked.dept;
  const serviceId = serviceChoice !== undefined ? serviceChoice : asked.service;
  const dept = departments.find((d) => d.slug === deptSlug) ?? null;
  const service = dept?.services.find((s) => s.id === serviceId) ?? null;
  const unsure = serviceId === UNSURE;

  const sessionInfo = sessions.find((s) => s.id === session)!;
  const modeInfo = modes.find((m) => m.id === mode)!;
  const team = dept ? advisorsFor(dept.slug) : [];
  const advisorInfo = team.find((a) => a.id === advisor) ?? null;
  const officeInfo = offices.find((o) => o.id === office)!;

  const days = useMemo(() => (now ? upcomingDays(now, 14) : []), [now]);
  const dayInfo = days.find((d) => d.iso === day) ?? null;
  const slots = useMemo(() => (now && dayInfo ? slotsFor(dayInfo, now, advisor) : []), [now, dayInfo, advisor]);

  // the fee is shown once the visitor has reached the step where a session length is chosen
  const priced = step >= 2;
  const fee = sessionInfo.price;
  const vat = Math.round(fee * VAT_RATE * 100) / 100;
  const total = fee + vat;

  const intl = localeMeta[locale].intl;
  const dayLabel = (iso: string, long = false) =>
    new Intl.DateTimeFormat(intl, long ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric", month: "short" }).format(new Date(`${iso}T12:00:00`));
  const whenLabel = day && time ? `${dayLabel(day, true)} · ${time}` : "";

  const go = (next: number) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const ready = [Boolean(dept) || unsure, Boolean(service) || unsure, true, Boolean(day && time), true, true];

  function validateDetails(): boolean {
    const phone = String(new FormData(form.current ?? undefined).get("phone") ?? "").trim();
    const next: Errors = {};
    if (details.name.trim().length < 2) next.name = t.details.errors.name;
    if (!EMAIL_RE.test(details.email.trim())) next.email = t.details.errors.email;
    if (!isPhone(phone)) next.phone = t.details.errors.phone;
    if (!consent) next.consent = t.details.errors.consent;
    setErrors(next);
    setDetails((d) => ({ ...d, phone }));
    return Object.keys(next).length === 0;
  }

  function confirm() {
    if (!day || !time) return;
    const booking: StoredBooking = {
      ref: bookingReference(new Date()),
      dept: dept?.slug ?? "",
      service: service?.id ?? UNSURE,
      session,
      mode,
      office: mode === "office" ? office : undefined,
      advisor,
      day,
      time,
      name: details.name.trim(),
      company: details.company.trim(),
      email: details.email.trim(),
      phone: details.phone,
      total,
      createdAt: new Date().toISOString(),
    };
    try {
      const list = JSON.parse(localStorage.getItem(BOOKINGS_KEY) ?? "[]") as StoredBooking[];
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify([booking, ...list].slice(0, 20)));
    } catch {
      /* storage unavailable: the confirmation screen still shows */
    }
    setDone(booking);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    setDone(null);
    setStep(0);
    setDept(null);
    setService(null);
    setDay(null);
    setTime(null);
    setAdvisor(ANY);
  }

  /* ------------------------------ confirmation ------------------------------ */

  if (done) {
    const summary = `${t.done.ref}: ${done.ref}\n${dept?.title ?? ""}${service ? ` — ${service.title}` : ""}\n${whenLabel} (GST)\n${sessionInfo.title[locale]} · ${modeInfo.title[locale]}`;
    return (
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }} className="mx-auto max-w-4xl text-center">
        <div className="lg-play mx-auto grid size-28 place-items-center rounded-full bg-surface shadow-lift">
          <LogoMark id="resolve" className="size-16" />
        </div>
        <h2 className="t-h1 mt-9 text-ink">
          <Accent text={t.done.title} />
        </h2>
        <p className="t-lead mx-auto mt-6 max-w-xl">{fmt(t.done.lead, { email: done.email })}</p>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-5 overflow-hidden rounded-card bg-surface text-start shadow-soft">
          <div className="tone-brand col-span-2 flex flex-col justify-between p-7">
            <p className="t-label text-muted">{t.done.ref}</p>
            <p className="t-num mt-3 whitespace-nowrap text-[1.45rem] leading-tight" dir="ltr">
              {done.ref}
            </p>
            <p className="mt-8 text-[1.05rem] font-semibold">{whenLabel}</p>
          </div>
          <dl className="col-span-3 grid grid-cols-2 gap-x-6 gap-y-5 p-7 text-[0.95rem]">
            <Row label={t.summary.department} value={dept?.title ?? "—"} />
            <Row label={t.summary.service} value={service?.title ?? t.summary.describe} />
            <Row label={t.summary.session} value={`${sessionInfo.title[locale]} · ${fmt(t.format.minutes, { n: sessionInfo.minutes })}`} />
            <Row label={t.summary.mode} value={mode === "office" ? `${modeInfo.title[locale]} · ${officeInfo.city[locale]}` : modeInfo.title[locale]} />
            <Row label={t.summary.advisor} value={advisorInfo ? advisorInfo.name[locale] : t.time.any} />
            <Row label={t.summary.total} value={fee === 0 ? t.summary.free : formatMoney(locale, total)} />
          </dl>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => downloadIcs(done, t.done.calendarTitle, summary, sessionInfo.minutes)} className="btn btn--accent btn--plain">
            <span className="flex items-center gap-2.5">
              <CalendarPlus aria-hidden strokeWidth={2} className="size-[1.1rem]" />
              {t.done.calendar}
            </span>
          </button>
          <a href={whatsappLink(summary)} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--plain">
            <span className="flex items-center gap-2.5">
              <WhatsAppIcon className="size-[1.1rem]" />
              {t.done.whatsapp}
            </span>
          </a>
          <button type="button" onClick={reset} className="btn btn--ghost btn--plain">
            <span>{t.done.another}</span>
          </button>
          <Link href={homeHref} className="link-underline px-3 pb-0.5 text-[0.92rem] font-semibold text-ink-soft">
            {labels.home}
          </Link>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <p className="t-label text-muted">{t.done.nextTitle}</p>
          <ol className="mt-6 grid grid-cols-3 gap-4 text-start">
            {t.done.next.map((item, i) => (
              <motion.li key={item} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.5 + i * 0.12 }} className="rounded-card bg-tint p-6">
                <span className="t-num text-[2.2rem] leading-none text-accent">{i + 1}</span>
                <p className="mt-4 text-[1rem] font-semibold leading-snug text-ink">{item}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </motion.div>
    );
  }

  /* ------------------------------ the six steps ------------------------------ */

  const option = (selected: boolean) =>
    cn(
      "glyph-host group relative flex w-full items-center gap-4 rounded-2xl bg-surface p-4 text-start transition-all duration-500 ease-expo",
      selected ? "shadow-[inset_0_0_0_2px_var(--accent),var(--shadow)]" : "shadow-[inset_0_0_0_1px_var(--line)] hover:-translate-y-0.5 hover:shadow-[inset_0_0_0_1px_var(--line-strong),var(--shadow)]",
    );
  const tick = (selected: boolean) => (
    <span className={cn("grid size-6 shrink-0 place-items-center rounded-full transition-all duration-300", selected ? "bg-accent text-on-accent" : "bg-sunken text-transparent")}>
      <Check aria-hidden strokeWidth={3.2} className="size-3.5" />
    </span>
  );
  const heading = (title: string, lead?: string) => (
    <div className="mb-8">
      <h2 className="t-h2 text-ink">{title}</h2>
      {lead && <p className="mt-3 text-[1.05rem] text-ink-soft">{lead}</p>}
    </div>
  );

  const modeIcon: Record<ModeId, ReactNode> = {
    video: <Video aria-hidden strokeWidth={1.7} className="size-6" />,
    phone: <Phone aria-hidden strokeWidth={1.7} className="size-6" />,
    office: <Building2 aria-hidden strokeWidth={1.7} className="size-6" />,
  };

  let panel: ReactNode = null;
  if (step === 0) {
    panel = (
      <>
        {heading(t.dept.title, t.dept.lead)}
        <div className="grid grid-cols-2 gap-3">
          {departments.map((item) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={deptSlug === item.slug}
              onClick={() => {
                setDept(item.slug);
                if (serviceId !== UNSURE) setService(null);
                go(1);
              }}
              className={option(deptSlug === item.slug)}
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-tint">
                <DeptGlyph name={item.glyph} className="size-9" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[1.05rem] font-semibold leading-tight text-ink">{item.title}</span>
                <span className="mt-1 block truncate text-[0.86rem] text-muted">{item.tagline}</span>
              </span>
              {tick(deptSlug === item.slug)}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setDept(null);
            setService(UNSURE);
            go(2);
          }}
          className="link-underline mt-7 pb-0.5 text-[0.95rem] font-semibold text-accent"
        >
          {t.service.unsure}
        </button>
      </>
    );
  } else if (step === 1) {
    panel = (
      <>
        {heading(t.service.title, t.service.lead)}
        <div className="grid grid-cols-2 gap-3">
          {(dept?.services ?? []).map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={serviceId === item.id}
              onClick={() => {
                setService(item.id);
                go(2);
              }}
              className={option(serviceId === item.id)}
            >
              <span className="t-num w-8 shrink-0 text-[1.05rem] text-accent">{pad2(i + 1)}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[1.02rem] font-semibold leading-tight text-ink">{item.title}</span>
                <span className="mt-1 block text-[0.86rem] leading-snug text-muted">{item.note}</span>
              </span>
              {tick(serviceId === item.id)}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={unsure}
            onClick={() => {
              setService(UNSURE);
              go(2);
            }}
            className={cn(option(unsure), "col-span-2 !bg-tint")}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-[1.2rem] font-semibold text-accent">?</span>
            <span className="flex-1">
              <span className="block text-[1.02rem] font-semibold text-ink">{t.service.unsure}</span>
              <span className="mt-0.5 block text-[0.86rem] text-muted">{t.service.unsureNote}</span>
            </span>
            {tick(unsure)}
          </button>
        </div>
      </>
    );
  } else if (step === 2) {
    panel = (
      <>
        {heading(t.format.title)}
        <p className="t-label mb-3 text-muted">{t.format.session}</p>
        <div className="grid grid-cols-3 gap-3">
          {sessions.map((item) => (
            <button key={item.id} type="button" aria-pressed={session === item.id} onClick={() => setSession(item.id)} className={cn(option(session === item.id), "!flex-col !items-start !gap-0 !p-5")}>
              <span className="flex w-full items-start justify-between">
                <span className="t-num text-[2.6rem] leading-none text-ink" dir="ltr">
                  {item.minutes}
                  <span className="ms-1 text-[0.9rem] font-medium tracking-normal text-muted">{t.format.minutes.replace("{n}", "").trim()}</span>
                </span>
                {tick(session === item.id)}
              </span>
              <span className="mt-5 block text-[1.02rem] font-semibold text-ink">{item.title[locale]}</span>
              <span className="mt-1 block text-[0.86rem] leading-snug text-muted">{item.note[locale]}</span>
              <span className={cn("chip mt-5 !shadow-none", item.price === 0 ? "!bg-accent !text-on-accent" : "!bg-tint")}>{item.price === 0 ? t.format.free : formatMoney(locale, item.price)}</span>
            </button>
          ))}
        </div>
        <p className="t-label mb-3 mt-9 text-muted">{t.format.mode}</p>
        <div className="grid grid-cols-3 gap-3">
          {modes.map((item) => (
            <button key={item.id} type="button" aria-pressed={mode === item.id} onClick={() => setMode(item.id)} className={option(mode === item.id)}>
              <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-300", mode === item.id ? "bg-accent text-on-accent" : "bg-tint text-accent")}>{modeIcon[item.id]}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[1rem] font-semibold text-ink">{item.title[locale]}</span>
                <span className="mt-0.5 block text-[0.82rem] leading-snug text-muted">{item.note[locale]}</span>
              </span>
            </button>
          ))}
        </div>
        <AnimatePresence initial={false}>
          {mode === "office" && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden">
              <p className="t-label mb-3 mt-7 text-muted">{t.format.office}</p>
              <div className="flex gap-2.5 pb-1">
                {offices.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={office === item.id}
                    onClick={() => setOffice(item.id)}
                    className={cn("h-12 rounded-full px-6 text-[0.95rem] font-semibold transition-all duration-300", office === item.id ? "bg-brand text-on-brand" : "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line-strong)]")}
                  >
                    {item.city[locale]}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  } else if (step === 3) {
    panel = (
      <>
        {heading(t.time.title, t.time.lead)}
        <div data-lenis-prevent className="no-scrollbar -mx-2 flex gap-2 overflow-x-auto px-2 pb-3 pt-1" dir={localeMeta[locale].dir}>
          {days.map((item, i) => {
            const date = new Date(`${item.iso}T12:00:00`);
            const selected = day === item.iso;
            return (
              <button
                key={item.iso}
                type="button"
                disabled={!item.open}
                aria-pressed={selected}
                onClick={() => {
                  setDay(item.iso);
                  setTime(null);
                }}
                className={cn(
                  "flex h-[5.6rem] w-[4.6rem] shrink-0 flex-col items-center justify-center rounded-2xl transition-all duration-300",
                  selected ? "bg-brand text-on-brand shadow-soft" : item.open ? "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line)] hover:-translate-y-0.5" : "bg-transparent text-muted/50",
                )}
              >
                <span className="text-[0.72rem] font-semibold uppercase tracking-wide lang-ar:text-[0.8rem]">{i === 0 ? t.time.today : new Intl.DateTimeFormat(intl, { weekday: "short" }).format(date)}</span>
                <span className="t-num mt-0.5 text-[1.7rem] leading-none" dir="ltr">
                  {date.getDate()}
                </span>
                <span className="mt-1 text-[0.68rem] font-medium opacity-70 lang-ar:text-[0.76rem]">{item.open ? new Intl.DateTimeFormat(intl, { month: "short" }).format(date) : t.time.closed}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 min-h-[9.5rem]">
          {!day ? (
            <div className="grid h-[9.5rem] place-items-center rounded-2xl border border-dashed border-line-strong text-[0.95rem] text-muted">↑</div>
          ) : slots.length === 0 ? (
            <div className="grid h-[9.5rem] place-items-center rounded-2xl bg-tint text-[0.95rem] text-ink-soft">{t.time.none}</div>
          ) : (
            <motion.div key={`${day}-${advisor}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="grid grid-cols-6 gap-2" dir="ltr">
              {slots.map((slot) => (
                <button
                  key={slot.time}
                  type="button"
                  disabled={slot.taken}
                  aria-pressed={time === slot.time}
                  onClick={() => setTime(slot.time)}
                  className={cn(
                    "h-12 rounded-xl text-[0.95rem] font-semibold transition-all duration-300",
                    time === slot.time ? "bg-accent text-on-accent shadow-soft" : slot.taken ? "text-muted/50 line-through" : "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_2px_var(--accent)]",
                  )}
                >
                  {slot.time}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {team.length > 0 && (
          <>
            <p className="t-label mb-3 mt-9 text-muted">{t.time.advisor}</p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                aria-pressed={advisor === ANY}
                onClick={() => {
                  setAdvisor(ANY);
                  setTime(null);
                }}
                className={cn("flex h-14 items-center gap-3 rounded-full ps-2 pe-5 text-start transition-all duration-300", advisor === ANY ? "bg-brand text-on-brand" : "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line-strong)]")}
              >
                <span className="grid size-10 place-items-center rounded-full bg-accent text-on-accent">
                  <Check aria-hidden strokeWidth={3} className="size-4" />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-semibold leading-tight">{t.time.any}</span>
                  <span className="block text-[0.72rem] opacity-70 lang-ar:text-[0.8rem]">{t.time.anyNote}</span>
                </span>
              </button>
              {team.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  aria-pressed={advisor === person.id}
                  onClick={() => {
                    setAdvisor(person.id);
                    setTime(null);
                  }}
                  className={cn("flex h-14 items-center gap-3 rounded-full ps-2 pe-5 text-start transition-all duration-300", advisor === person.id ? "bg-brand text-on-brand" : "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line-strong)]")}
                >
                  <span className={cn("grid size-10 place-items-center rounded-full text-[0.8rem] font-semibold", tones[person.tone - 1])} dir="ltr">
                    {person.initials}
                  </span>
                  <span>
                    <span className="block text-[0.92rem] font-semibold leading-tight">{person.name[locale]}</span>
                    <span className="mt-0.5 flex gap-1">
                      {person.languages.map((l) => (
                        <LocaleFlag key={l} locale={l} className="text-[0.7rem]" />
                      ))}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </>
    );
  } else if (step === 5) {
    const line = (label: string, value: string, to: number) => (
      <div className="flex items-center gap-5 border-b border-line py-4 last:border-b-0">
        <dt className="w-36 shrink-0 text-[0.84rem] font-medium text-muted">{label}</dt>
        <dd className="flex-1 text-[1rem] font-semibold text-ink">{value}</dd>
        <button type="button" onClick={() => go(to)} className="link-underline pb-0.5 text-[0.84rem] font-semibold text-accent">
          {t.review.edit}
        </button>
      </div>
    );
    const methods: { id: Pay; label: string; icon: ReactNode }[] = [
      { id: "card", label: t.review.card, icon: <CreditCard aria-hidden strokeWidth={1.7} className="size-5" /> },
      { id: "apple", label: t.review.applePay, icon: <Smartphone aria-hidden strokeWidth={1.7} className="size-5" /> },
      { id: "later", label: t.review.later, icon: <Wallet aria-hidden strokeWidth={1.7} className="size-5" /> },
    ];
    panel = (
      <>
        {heading(t.review.title)}
        <dl className="rounded-2xl bg-surface px-6 shadow-[inset_0_0_0_1px_var(--line)]">
          {line(t.summary.department, dept?.title ?? "—", 0)}
          {line(t.summary.service, service?.title ?? t.summary.describe, dept ? 1 : 0)}
          {line(t.summary.session, `${sessionInfo.title[locale]} · ${fmt(t.format.minutes, { n: sessionInfo.minutes })} · ${mode === "office" ? `${modeInfo.title[locale]}, ${officeInfo.city[locale]}` : modeInfo.title[locale]}`, 2)}
          {line(t.summary.when, `${whenLabel}${advisorInfo ? ` · ${advisorInfo.name[locale]}` : ""}`, 3)}
          {line(t.details.title, `${details.name} · ${details.email}`, 4)}
        </dl>
        {fee > 0 && (
          <>
            <p className="t-label mb-3 mt-9 text-muted">{t.review.pay}</p>
            <div className="grid grid-cols-3 gap-3">
              {methods.map((method) => (
                <button key={method.id} type="button" aria-pressed={pay === method.id} onClick={() => setPay(method.id)} className={option(pay === method.id)}>
                  <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", pay === method.id ? "bg-accent text-on-accent" : "bg-tint text-accent")}>{method.icon}</span>
                  <span className="flex-1 text-[0.98rem] font-semibold text-ink">{method.label}</span>
                </button>
              ))}
            </div>
          </>
        )}
        <p className="mt-6 flex items-center gap-2.5 text-[0.88rem] text-muted">
          <span className="size-1.5 animate-blink rounded-full bg-accent" />
          {t.review.payNote}
        </p>
      </>
    );
  }

  const fieldLabel = "mb-2 block text-[0.86rem] font-semibold text-ink";
  const error = (key: keyof Errors) =>
    errors[key] ? (
      <p role="alert" className="mt-1.5 text-[0.82rem] font-medium text-danger">
        {errors[key]}
      </p>
    ) : null;

  return (
    <div className="grid grid-cols-12 items-start gap-8">
      <div className="col-span-8">
        {/* where you are */}
        <ol className="mb-8 flex items-center gap-1.5">
          {t.steps.map((label, i) => {
            const state = i < step ? "past" : i === step ? "now" : "next";
            return (
              <li key={label} className="flex flex-1 items-center gap-1.5 last:flex-none">
                <button
                  type="button"
                  disabled={state === "next"}
                  onClick={() => go(i)}
                  aria-current={state === "now" ? "step" : undefined}
                  className={cn("flex items-center gap-2.5 rounded-full py-1 pe-3 ps-1 text-[0.84rem] font-semibold transition-colors duration-300 lang-ar:text-[0.92rem]", state === "next" ? "text-muted" : "text-ink")}
                >
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-full text-[0.8rem] transition-all duration-500 ease-expo",
                      state === "past" ? "bg-accent text-on-accent" : state === "now" ? "scale-110 bg-brand text-on-brand" : "bg-sunken text-muted",
                    )}
                  >
                    {state === "past" ? <Check aria-hidden strokeWidth={3.2} className="size-3.5" /> : i + 1}
                  </span>
                  <span className={cn(state !== "now" && "max-2xl:hidden")}>{label}</span>
                </button>
                {i < t.steps.length - 1 && (
                  <span aria-hidden className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-sunken">
                    <span className={cn("absolute inset-0 origin-[0_50%] bg-accent transition-transform duration-700 ease-expo rtl:origin-[100%_50%]", i < step ? "scale-x-100" : "scale-x-0")} />
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div className="min-h-[34rem] rounded-card bg-bg p-9 shadow-[inset_0_0_0_1px_var(--line)]">
          <AnimatePresence mode="wait" initial={false}>
            {step !== 4 && (
              <motion.div key={step} initial={{ opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.45, ease: EASE }}>
                {panel}
              </motion.div>
            )}
          </AnimatePresence>

          {/* the details form stays mounted, so what was typed survives a trip to another step */}
          <form ref={form} hidden={step !== 4} noValidate onSubmit={(e) => e.preventDefault()} className={cn(step === 4 && "animate-[fade-up_0.6s_var(--ease-expo)_both]")}>
            {heading(t.details.title)}
            <div className="grid grid-cols-2 gap-x-5 gap-y-5">
              <div>
                <label htmlFor="bk-name" className={fieldLabel}>
                  {t.details.name}
                </label>
                <input id="bk-name" className="field" autoComplete="name" value={details.name} aria-invalid={errors.name ? true : undefined} onChange={(e) => setDetails((d) => ({ ...d, name: e.target.value }))} />
                {error("name")}
              </div>
              <div>
                <label htmlFor="bk-company" className={fieldLabel}>
                  {t.details.company}
                </label>
                <input id="bk-company" className="field" autoComplete="organization" value={details.company} onChange={(e) => setDetails((d) => ({ ...d, company: e.target.value }))} />
              </div>
              <div>
                <label htmlFor="bk-email" className={fieldLabel}>
                  {t.details.email}
                </label>
                <input
                  id="bk-email"
                  type="email"
                  dir="ltr"
                  className="field"
                  autoComplete="email"
                  value={details.email}
                  aria-invalid={errors.email ? true : undefined}
                  onChange={(e) => setDetails((d) => ({ ...d, email: e.target.value }))}
                />
                {error("email")}
              </div>
              <div>
                <label htmlFor="bk-phone" className={fieldLabel}>
                  {t.details.phone}
                </label>
                <PhoneField id="bk-phone" locale={locale} labels={{ phoneCountry: t.details.phoneCountry, phoneSuggested: t.details.phoneSuggested, phoneAll: t.details.phoneAll }} error={errors.phone} />
                {error("phone")}
              </div>
              <div className="col-span-2">
                <span className={fieldLabel}>{t.details.language}</span>
                <div className="flex gap-2.5">
                  {locales.map((l) => (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={language === l}
                      onClick={() => setLanguage(l)}
                      className={cn("flex h-12 items-center gap-2.5 rounded-full px-5 text-[0.94rem] font-semibold transition-all duration-300", language === l ? "bg-brand text-on-brand" : "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line-strong)]")}
                    >
                      <LocaleFlag locale={l} />
                      {localeMeta[l].name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-span-2">
                <label htmlFor="bk-brief" className={fieldLabel}>
                  {t.details.brief}
                </label>
                <textarea id="bk-brief" className="field" placeholder={t.details.briefHint} value={details.brief} onChange={(e) => setDetails((d) => ({ ...d, brief: e.target.value }))} />
              </div>
              <label className="col-span-2 flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-line-strong p-4 transition-colors duration-300 hover:bg-surface">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-tint text-accent">
                  <FileUp aria-hidden strokeWidth={1.8} className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block text-[0.95rem] font-semibold text-ink">{files > 0 ? fmt(t.details.filesCount, { n: files }) : t.details.files}</span>
                  <span className="block text-[0.82rem] text-muted">{t.details.filesHint}</span>
                </span>
                <input type="file" multiple accept="application/pdf,image/*" className="sr-only" onChange={(e) => setFiles(e.target.files?.length ?? 0)} />
              </label>
              <div className="col-span-2">
                <label className="flex cursor-pointer items-center gap-3 text-[0.95rem] text-ink-soft">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="size-5 accent-(--accent)" />
                  {t.details.consent}
                </label>
                {error("consent")}
              </div>
            </div>
          </form>
        </div>

        {/* back / continue */}
        <div className="mt-6 flex items-center justify-between">
          <button type="button" onClick={() => go(Math.max(0, step === 2 && unsure && !dept ? 0 : step - 1))} disabled={step === 0} className="btn btn--ghost btn--plain disabled:opacity-0">
            <span className="flex items-center gap-2.5">
              <ArrowLeft aria-hidden strokeWidth={2} className="size-4 rtl:-scale-x-100" />
              {labels.back}
            </span>
          </button>
          {step < 5 ? (
            <button
              type="button"
              disabled={!ready[step]}
              onClick={() => {
                if (step === 4 && !validateDetails()) return;
                go(step + 1);
              }}
              className="btn btn--plain"
            >
              <span className="flex items-center gap-2.5">
                {labels.next}
                <ArrowRight aria-hidden strokeWidth={2} className="size-4 rtl:-scale-x-100" />
              </span>
            </button>
          ) : (
            <button type="button" onClick={confirm} className="btn btn--accent btn--plain">
              <span className="flex items-center gap-2.5">
                <Check aria-hidden strokeWidth={2.6} className="size-4" />
                {t.review.confirm}
                {fee > 0 && <span className="opacity-80">· {formatMoney(locale, total)}</span>}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* the booking so far */}
      <aside className="sticky top-[calc(var(--header-h)+1rem)] col-span-4">
        <div className="overflow-hidden rounded-card bg-surface shadow-soft">
          <div className="tone-brand px-7 py-6">
            <p className="t-label text-muted">{t.summary.title}</p>
            <p className="t-h3 mt-2 min-h-[2.4em]">{dept ? dept.title : unsure ? t.summary.describe : "—"}</p>
          </div>
          <dl className="space-y-4 px-7 py-6 text-[0.94rem]">
            <Row label={t.summary.service} value={service?.title ?? (unsure ? t.summary.describe : "—")} />
            <Row label={t.summary.session} value={step >= 2 ? `${sessionInfo.title[locale]} · ${fmt(t.format.minutes, { n: sessionInfo.minutes })}` : "—"} />
            <Row label={t.summary.mode} value={step >= 2 ? (mode === "office" ? `${modeInfo.title[locale]} · ${officeInfo.city[locale]}` : modeInfo.title[locale]) : "—"} />
            <Row label={t.summary.when} value={whenLabel || "—"} />
            <Row label={t.summary.advisor} value={step >= 3 ? (advisorInfo ? advisorInfo.name[locale] : t.time.any) : "—"} />
          </dl>
          <div className="border-t border-line px-7 py-6 text-[0.94rem]">
            <div className="flex justify-between text-ink-soft">
              <span>{t.summary.fee}</span>
              <span className="font-semibold text-ink">{!priced ? "—" : fee === 0 ? t.summary.free : formatMoney(locale, fee)}</span>
            </div>
            <div className="mt-2 flex justify-between text-ink-soft">
              <span>{t.summary.vat}</span>
              <span className="font-semibold text-ink">{priced ? formatMoney(locale, vat) : "—"}</span>
            </div>
            <div className="mt-5 flex items-end justify-between border-t border-line pt-5">
              <span className="font-semibold text-ink">{t.summary.total}</span>
              <motion.span key={`${priced}-${total}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="t-num text-[2.1rem] leading-none text-ink">
                {!priced ? "—" : fee === 0 ? t.summary.free : formatMoney(locale, total)}
              </motion.span>
            </div>
          </div>
        </div>
        <p className="mt-4 flex items-center justify-center gap-2.5 text-center text-[0.82rem] text-muted">
          <span className="size-1.5 animate-blink rounded-full bg-accent" />
          {t.demo}
        </p>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[0.76rem] font-semibold uppercase tracking-[0.1em] text-muted lang-ar:text-[0.84rem]">{label}</dt>
      <dd className="mt-1 font-semibold leading-snug text-ink">{value}</dd>
    </div>
  );
}

/** Saves the appointment as a calendar file. Times are written in the UAE's time zone. */
function downloadIcs(booking: StoredBooking, title: string, description: string, minutes: number) {
  const [h, m] = booking.time.split(":").map(Number);
  const start = `${booking.day.replace(/-/g, "")}T${pad2(h)}${pad2(m)}00`;
  const endMinutes = h * 60 + m + minutes;
  const end = `${booking.day.replace(/-/g, "")}T${pad2(Math.floor(endMinutes / 60))}${pad2(endMinutes % 60)}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const escape = (text: string) => text.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lex Resolvo//Booking demo//EN",
    "BEGIN:VEVENT",
    `UID:${booking.ref}@lex-resolvo.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Asia/Dubai:${start}`,
    `DTEND;TZID=Asia/Dubai:${end}`,
    `SUMMARY:${escape(title)}`,
    `DESCRIPTION:${escape(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${booking.ref}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}
