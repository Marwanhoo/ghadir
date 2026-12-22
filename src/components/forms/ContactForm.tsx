"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Send } from "lucide-react";
import { LogoMark } from "@/components/brand/Logos";
import type { Dictionary } from "@/content/en";
import { useFormSubmit } from "@/lib/forms";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { EMAIL_RE } from "@/lib/validation";
import { PhoneField } from "./PhoneField";

type Props = {
  locale: Locale;
  t: Dictionary["contact"]["form"];
  phoneLabels: { phoneCountry: string; phoneSuggested: string; phoneAll: string };
  departments: { slug: string; title: string }[];
};

/** A short message to the firm. Posts to /api/contact like every other form on the site. */
export function ContactForm({ locale, t, phoneLabels, departments }: Props) {
  const { status, submit } = useFormSubmit("contact", locale);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: typeof errors = {};
    if (String(data.get("name") ?? "").trim().length < 2) next.name = t.required;
    if (!EMAIL_RE.test(String(data.get("email") ?? "").trim())) next.email = t.emailInvalid;
    if (String(data.get("message") ?? "").trim().length < 2) next.message = t.required;
    setErrors(next);
    if (Object.keys(next).length) return;
    data.set("page", window.location.pathname);
    await submit(data);
  }

  const label = "mb-2 block text-[0.86rem] font-semibold text-ink";
  const hint = (text?: string) =>
    text ? (
      <p role="alert" className="mt-1.5 text-[0.82rem] font-medium text-danger">
        {text}
      </p>
    ) : null;

  return (
    <div className="relative rounded-card bg-surface p-9 shadow-soft">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg-play grid min-h-[30rem] place-items-center text-center"
            role="status"
          >
            <div>
              <LogoMark id="resolve" className="mx-auto size-24" />
              <p className="t-h3 mt-8 text-ink">{t.success}</p>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} onSubmit={onSubmit} noValidate>
            <h2 className="t-h3 text-ink">{t.title}</h2>
            <div className="mt-7 grid grid-cols-2 gap-5">
              <div>
                <label htmlFor="ct-name" className={label}>
                  {t.name}
                </label>
                <input id="ct-name" name="name" className="field" autoComplete="name" aria-invalid={errors.name ? true : undefined} />
                {hint(errors.name)}
              </div>
              <div>
                <label htmlFor="ct-email" className={label}>
                  {t.email}
                </label>
                <input id="ct-email" name="email" type="email" dir="ltr" className="field" autoComplete="email" aria-invalid={errors.email ? true : undefined} />
                {hint(errors.email)}
              </div>
              <div>
                <label htmlFor="ct-phone" className={label}>
                  {t.phone}
                </label>
                <PhoneField id="ct-phone" locale={locale} labels={phoneLabels} />
              </div>
              <div>
                <label htmlFor="ct-dept" className={label}>
                  {t.department}
                </label>
                <select id="ct-dept" name="subject" className="field" defaultValue="">
                  <option value="">{t.departmentAny}</option>
                  {departments.map((dept) => (
                    <option key={dept.slug} value={dept.title}>
                      {dept.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-2">
                <label htmlFor="ct-message" className={label}>
                  {t.message}
                </label>
                <textarea id="ct-message" name="message" className="field" aria-invalid={errors.message ? true : undefined} />
                {hint(errors.message)}
              </div>
            </div>
            {/* honeypot: real visitors never see or fill this */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -start-[200vw] size-px opacity-0" />

            <div className="mt-7 flex items-center justify-between gap-6">
              <p className="max-w-xs text-[0.8rem] leading-snug text-muted">{t.note}</p>
              <button type="submit" disabled={status === "sending"} className={cn("btn btn--plain", status === "sending" && "opacity-70")}>
                <span className="flex items-center gap-2.5">
                  {status === "sending" ? <Check aria-hidden strokeWidth={2.4} className="size-4 animate-pulse" /> : <Send aria-hidden strokeWidth={2} className="size-4 rtl:-scale-x-100" />}
                  {status === "sending" ? t.sending : t.send}
                </span>
              </button>
            </div>
            {status === "error" && (
              <p role="alert" className="mt-5 rounded-xl bg-[color-mix(in_oklab,var(--danger)_10%,transparent)] px-4 py-3 text-[0.9rem] font-medium text-danger">
                {t.error}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
