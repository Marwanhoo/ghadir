"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Dictionary } from "@/content/en";
import { summarise, useFormSubmit } from "@/lib/forms";
import type { Locale } from "@/lib/i18n";
import { EMAIL_RE, isPhone } from "@/lib/validation";
import { cn, fmt, pad2 } from "@/lib/utils";
import { ErrorFallback, Field, Honeypot, SubmitButton, SuccessPanel } from "./Forms";
import { PhoneField } from "./PhoneField";

type Planner = Dictionary["setup"]["planner"];
type Answers = { activity: string; jurisdiction: string; owners: string; visas: string; office: string; businessName: string };
type StepKey = keyof Planner["steps"];

const ORDER: StepKey[] = ["activity", "jurisdiction", "owners", "visas", "office", "name", "contact"];
const EASE = [0.16, 1, 0.3, 1] as const;

/** Seven-step questionnaire that turns a rough idea into a brief our advisors can act on. */
export function SetupPlanner({
  locale,
  p,
  f,
  labels,
  channel,
}: {
  locale: Locale;
  p: Planner;
  f: Dictionary["forms"];
  labels: { back: string; next: string };
  channel: { whatsapp: string; email: string };
}) {
  const uid = useId();
  const reduce = useReducedMotion();
  const rtl = locale === "ar";
  const { status, submit, reset } = useFormSubmit("planner", locale);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>({ activity: "", jurisdiction: "", owners: "", visas: "", office: "", businessName: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [summary, setSummary] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const key = ORDER[step];
  const total = ORDER.length;

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const go = (to: number) => {
    setDirection(to > step ? 1 : -1);
    setErrors({});
    setStep(Math.max(0, Math.min(total - 1, to)));
  };

  const answerFor = (k: StepKey): string =>
    k === "name" ? answers.businessName : k === "contact" ? "" : (answers[k as keyof Answers] ?? "");

  function next() {
    if (key !== "name" && key !== "contact" && !answerFor(key)) {
      setErrors({ [key]: f.required });
      return;
    }
    go(step + 1);
  }

  function choose(k: keyof Answers, value: string) {
    setAnswers((a) => ({ ...a, [k]: value }));
    setErrors({});
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => go(step + 1), 320); // let the selection register, then move on
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (key !== "contact") return next();
    const data = new FormData(event.currentTarget);
    const v = (k: string) => String(data.get(k) ?? "").trim();
    const nextErrors: Record<string, string> = {};
    if (v("name").length < 2) nextErrors.name = f.required;
    if (!v("email")) nextErrors.email = f.required;
    else if (!EMAIL_RE.test(v("email"))) nextErrors.email = f.invalidEmail;
    if (v("phone") && !isPhone(v("phone"))) nextErrors.phone = f.invalidPhone;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    for (const [k, value] of Object.entries(answers)) data.set(k, value);
    data.set("page", window.location.pathname);
    setSummary(
      summarise([
        [p.steps.activity.label, answers.activity],
        [p.steps.jurisdiction.label, answers.jurisdiction],
        [p.steps.owners.label, answers.owners],
        [p.steps.visas.label, answers.visas],
        [p.steps.office.label, answers.office],
        [p.steps.name.label, answers.businessName],
        [f.name, v("name")],
        [f.email, v("email")],
        [f.phone, v("phone")],
        [f.nationality, v("nationality")],
        [f.message, v("message")],
      ]),
    );
    await submit(data);
  }

  const id = (name: string) => `${uid}-${name}`;
  const shift = reduce ? 0 : 36 * direction * (rtl ? -1 : 1);

  if (status === "success") {
    return (
      <div className="rounded-[1.5rem] border border-line bg-surface p-7 shadow-soft lg:p-12">
        <SuccessPanel
          title={f.successTitle}
          body={f.success}
          action={f.another}
          onReset={() => {
            setAnswers({ activity: "", jurisdiction: "", owners: "", visas: "", office: "", businessName: "" });
            setStep(0);
            reset();
          }}
        />
      </div>
    );
  }

  const radio = (k: "jurisdiction" | "owners" | "visas" | "office") => {
    const options = p.steps[k].options;
    return (
      <div role="radiogroup" aria-labelledby={id("question")} className={cn("grid gap-3", options.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
        {options.map((option) => {
          const on = answers[k] === option;
          return (
            <label
              key={option}
              className={cn(
                "group relative flex min-h-[5.25rem] cursor-pointer items-center justify-between gap-4 rounded-2xl border px-6 py-5 text-[1rem] transition-[border-color,background-color,transform] duration-500 ease-expo hover:-translate-y-0.5",
                on ? "border-accent bg-accent/[0.08] text-ink" : "border-line-strong text-ink-soft hover:border-accent/70",
              )}
            >
              <input type="radio" name={`${uid}-${k}`} value={option} checked={on} onChange={() => choose(k, option)} className="peer sr-only" />
              <span className="font-medium">{option}</span>
              <span
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
                  on ? "border-accent bg-accent text-on-accent" : "border-line-strong text-transparent",
                )}
              >
                <Check aria-hidden strokeWidth={2.5} className="size-3.5" />
              </span>
            </label>
          );
        })}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate className="relative overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-soft">
      <Honeypot />

      {/* progress */}
      <div className="flex items-center justify-between gap-6 border-b border-line px-6 py-5 lg:px-10">
        <p className="t-label text-accent-ink" aria-live="polite">
          {fmt(p.stepOf, { current: step + 1, total })}
        </p>
        <ol className="hidden items-center gap-1.5 sm:flex" aria-hidden>
          {ORDER.map((k, i) => (
            <li key={k} className={cn("h-1 rounded-full transition-all duration-700 ease-expo", i === step ? "w-9 bg-accent" : i < step ? "w-4 bg-accent/60" : "w-4 bg-line-strong")} />
          ))}
        </ol>
      </div>
      <div aria-hidden className="h-px w-full bg-line sm:hidden">
        <div className="h-px origin-[0_50%] bg-accent transition-transform duration-700 ease-expo rtl:origin-[100%_50%]" style={{ transform: `scaleX(${(step + 1) / total})` }} />
      </div>

      <div className="grid lg:grid-cols-[15rem_1fr]">
        {/* step list (desktop) */}
        <ol className="hidden border-e border-line p-8 lg:block">
          {ORDER.map((k, i) => {
            const done = i < step;
            const value = answerFor(k);
            return (
              <li key={k}>
                <button
                  type="button"
                  disabled={i > step}
                  onClick={() => go(i)}
                  className={cn(
                    "flex w-full items-baseline gap-3 py-2.5 text-start text-[0.9rem] transition-colors duration-300",
                    i === step ? "text-ink" : done ? "text-ink-soft hover:text-ink" : "text-muted/70",
                  )}
                >
                  <span className={cn("t-num w-6 shrink-0 text-[0.8rem]", i <= step ? "text-accent-ink" : "")}>{pad2(i + 1)}</span>
                  <span className="min-w-0">
                    <span className="block font-medium">{p.steps[k].label}</span>
                    {done && value && <span className="mt-0.5 block truncate text-[0.78rem] text-muted">{value}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="p-6 sm:p-8 lg:p-12">
          <div className="min-h-[19rem]">
            <AnimatePresence mode="wait" initial={false} custom={shift}>
              <motion.div
                key={key}
                initial={{ opacity: 0, x: shift }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -shift }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <h3 id={id("question")} className="t-h3 text-ink">
                  {p.steps[key].question}
                </h3>

                <div className="mt-8">
                  {key === "activity" && (
                    <Field id={id("activity")} label={p.steps.activity.label} error={errors.activity}>
                      <select
                        id={id("activity")}
                        value={answers.activity}
                        onChange={(e) => {
                          setAnswers((a) => ({ ...a, activity: e.target.value }));
                          setErrors({});
                        }}
                        aria-invalid={errors.activity ? true : undefined}
                        className="field text-[1.05rem]"
                      >
                        <option value="">{p.steps.activity.placeholder}</option>
                        {p.activities.map((activity) => (
                          <option key={activity} value={activity}>
                            {activity}
                          </option>
                        ))}
                      </select>
                    </Field>
                  )}

                  {(key === "jurisdiction" || key === "owners" || key === "visas" || key === "office") && (
                    <>
                      {radio(key)}
                      {errors[key] && (
                        <p role="alert" className="mt-3 text-[0.8rem] text-danger">
                          {errors[key]}
                        </p>
                      )}
                    </>
                  )}

                  {key === "name" && (
                    <Field id={id("businessName")} label={p.steps.name.label}>
                      <input
                        id={id("businessName")}
                        type="text"
                        value={answers.businessName}
                        onChange={(e) => setAnswers((a) => ({ ...a, businessName: e.target.value }))}
                        placeholder={p.steps.name.placeholder}
                        className="field text-[1.05rem]"
                      />
                    </Field>
                  )}

                  {key === "contact" && (
                    <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                      <Field id={id("name")} label={f.name} error={errors.name}>
                        <input id={id("name")} name="name" type="text" autoComplete="name" className="field" aria-invalid={errors.name ? true : undefined} />
                      </Field>
                      <Field id={id("email")} label={f.email} error={errors.email}>
                        <input id={id("email")} name="email" type="email" autoComplete="email" dir="ltr" className="field text-start rtl:text-right" aria-invalid={errors.email ? true : undefined} />
                      </Field>
                      <Field id={id("phone")} label={f.phone} error={errors.phone}>
                        <PhoneField id={id("phone")} locale={locale} labels={f} error={errors.phone} />
                      </Field>
                      <Field id={id("nationality")} label={f.nationality}>
                        <input id={id("nationality")} name="nationality" type="text" autoComplete="country-name" className="field" />
                      </Field>
                      <Field id={id("message")} label={f.messageOptional} className="sm:col-span-2">
                        <textarea id={id("message")} name="message" rows={2} className="field resize-y" />
                      </Field>
                      {status === "error" && (
                        <div className="sm:col-span-2">
                          <ErrorFallback f={f} summary={summary} channel={channel} subject="Business setup plan" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
            <button
              type="button"
              onClick={() => go(step - 1)}
              disabled={step === 0}
              className="inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-0 lang-ar:text-[0.95rem]"
            >
              <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4 rtl:-scale-x-100" />
              {labels.back}
            </button>
            {key === "contact" ? (
              <SubmitButton status={status} label={p.submit} sending={f.sending} />
            ) : (
              <Button type="submit">{labels.next}</Button>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
