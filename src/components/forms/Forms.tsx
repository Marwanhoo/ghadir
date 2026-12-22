"use client";

import { useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Check, CircleAlert, LoaderCircle, Mail, Paperclip, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import type { Dictionary } from "@/content/en";
import { summarise, useFormSubmit, type SubmitStatus } from "@/lib/forms";
import type { Locale } from "@/lib/i18n";
import { fmt } from "@/lib/utils";
import { ATTACH_MAX_FILES, CV_EXTENSIONS, CV_MAX_BYTES, EMAIL_RE, UPLOAD_MAX_BYTES, UPLOAD_MAX_MB, extensionOf, isPhone, normaliseLink } from "@/lib/validation";
import { Attachments, useAttachments } from "./Attachments";
import { PhoneField } from "./PhoneField";

export type FormLabels = Dictionary["forms"];
type Errors = Record<string, string>;
type Channel = { whatsapp: string; email: string };

/* ------------------------------ building blocks ------------------------------ */

export function Field({
  id,
  label,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="t-label block text-muted">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-2 text-[0.78rem] text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-[0.8rem] text-danger">
          <CircleAlert aria-hidden className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/** "Link (optional)" → "Link": field labels as they should read in a message sent on to the firm. */
const bare = (label: string) => label.replace(/\s*\([^)]*\)\s*$/, "");

const aria = (id: string, error?: string) => ({
  "aria-invalid": error ? (true as const) : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

export function Honeypot() {
  return (
    <div aria-hidden className="absolute -start-[200vw] size-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function Consent({ id, label, error }: { id: string; label: string; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-[0.88rem] leading-snug text-ink-soft">
        <input id={id} name="consent" type="checkbox" value="yes" className="peer sr-only" {...aria(id, error)} />
        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[5px] border border-line-strong text-transparent transition-colors duration-300 peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
          <Check aria-hidden strokeWidth={2.5} className="size-3.5" />
        </span>
        <span>{label}</span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[0.8rem] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function SuccessPanel({ title, body, action, onReset }: { title: string; body: string; action?: string; onReset?: () => void }) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-start py-6"
    >
      <span className="grid size-14 place-items-center rounded-full border border-accent text-accent">
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <motion.path d="M5 12.5 10 17.5 19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, delay: 0.25, ease: [0.65, 0, 0.35, 1] }} />
        </svg>
      </span>
      <h3 className="t-h3 mt-6 text-ink">{title}</h3>
      <p className="mt-3 max-w-md text-[1rem] leading-relaxed text-ink-soft">{body}</p>
      {action && onReset && (
        <button type="button" onClick={onReset} className="link-underline mt-7 pb-1 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ink lang-ar:text-[0.95rem]">
          {action}
        </button>
      )}
    </motion.div>
  );
}

/** Shown when delivery fails: the visitor can still send the same details by WhatsApp or email. */
export function ErrorFallback({ f, summary, channel, subject, hasFiles = false }: { f: FormLabels; summary: string; channel: Channel; subject: string; hasFiles?: boolean }) {
  return (
    <div role="alert" className="rounded-2xl border border-danger/40 bg-danger/[0.06] p-5">
      <p className="flex items-center gap-2 font-medium text-ink">
        <CircleAlert aria-hidden className="size-4 text-danger" />
        {f.errorTitle}
      </p>
      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">
        {f.error}
        {hasFiles && <> {f.fallbackAttachNote}</>}
      </p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.88rem] font-medium">
        <a href={`https://wa.me/${channel.whatsapp}?text=${encodeURIComponent(summary)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink">
          <WhatsAppIcon className="size-4 text-accent" />
          <span className="link-underline pb-0.5">{f.fallbackWhatsapp}</span>
        </a>
        <a href={`mailto:${channel.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`} className="inline-flex items-center gap-2 text-ink">
          <Mail aria-hidden strokeWidth={1.5} className="size-4 text-accent" />
          <span className="link-underline pb-0.5">{f.fallbackEmail}</span>
        </a>
      </div>
    </div>
  );
}

export function SubmitButton({ status, label, sending }: { status: SubmitStatus; label: string; sending: string }) {
  const busy = status === "sending";
  return (
    <Button type="submit" disabled={busy} icon={busy ? "none" : "arrow"} aria-busy={busy}>
      {busy ? (
        <span className="inline-flex items-center gap-2.5">
          <LoaderCircle aria-hidden className="size-4 animate-spin" />
          {sending}
        </span>
      ) : (
        label
      )}
    </Button>
  );
}

function focusFirstInvalid(form: HTMLFormElement, errors: Errors) {
  const first = Object.keys(errors)[0];
  if (!first) return;
  const el = form.querySelector<HTMLElement>(`[data-field="${first}"]`) ?? form.querySelector<HTMLElement>(`[name="${first}"]`);
  el?.focus({ preventScroll: false });
}

function validateContact(data: FormData, f: FormLabels, needConsent = true): Errors {
  const v = (k: string) => String(data.get(k) ?? "").trim();
  const errors: Errors = {};
  if (v("name").length < 2) errors.name = f.required;
  if (!v("email")) errors.email = f.required;
  else if (!EMAIL_RE.test(v("email"))) errors.email = f.invalidEmail;
  if (v("phone") && !isPhone(v("phone"))) errors.phone = f.invalidPhone;
  if (v("link") && normaliseLink(v("link")) === null) errors.link = f.invalidLink;
  if (needConsent && !data.get("consent")) errors.consent = f.consentRequired;
  return errors;
}

/* ------------------------------ contact form ------------------------------ */

export function ContactForm({
  locale,
  f,
  subjects,
  channel,
  preset,
}: {
  locale: Locale;
  f: FormLabels;
  subjects: string[];
  channel: Channel;
  preset?: string;
}) {
  const uid = useId();
  const { status, submit, reset } = useFormSubmit("contact", locale);
  const attach = useAttachments(f);
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState("");
  const id = (name: string) => `${uid}-${name}`;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (attach.busy) return; // pictures are still being prepared
    const form = event.currentTarget;
    const data = new FormData(form);
    const next = validateContact(data, f);
    const size = attach.files.reduce((sum, file) => sum + file.size, 0);
    if (attach.files.length > ATTACH_MAX_FILES) next.attachments = fmt(f.attachTooMany, { count: ATTACH_MAX_FILES });
    else if (size > UPLOAD_MAX_BYTES) next.attachments = fmt(f.attachTooLarge, { mb: UPLOAD_MAX_MB });
    setErrors(next);
    if (Object.keys(next).length) return focusFirstInvalid(form, next);
    const v = (k: string) => String(data.get(k) ?? "");
    const link = normaliseLink(v("link")) ?? "";
    data.set("link", link);
    data.set("page", window.location.pathname);
    for (const file of attach.files) data.append("attachments", file, file.name);
    setSummary(
      summarise([
        [f.name, v("name")],
        [f.email, v("email")],
        [f.phone, v("phone")],
        [f.subject, v("subject")],
        [f.message, v("message")],
        [bare(f.link), link],
        [bare(f.attachments), attach.files.map((file) => file.name).join(", ")],
      ]),
    );
    if (await submit(data)) attach.clear();
  }

  if (status === "success") return <SuccessPanel title={f.successTitle} body={f.success} action={f.another} onReset={reset} />;

  return (
    <form onSubmit={onSubmit} noValidate {...attach.dropzone} className="relative grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <Honeypot />
      <Field id={id("name")} label={f.name} error={errors.name}>
        <input id={id("name")} name="name" type="text" autoComplete="name" className="field" {...aria(id("name"), errors.name)} />
      </Field>
      <Field id={id("email")} label={f.email} error={errors.email}>
        <input id={id("email")} name="email" type="email" autoComplete="email" inputMode="email" dir="ltr" className="field text-start rtl:text-right" {...aria(id("email"), errors.email)} />
      </Field>
      <Field id={id("phone")} label={f.phone} error={errors.phone}>
        <PhoneField id={id("phone")} locale={locale} labels={f} error={errors.phone} />
      </Field>
      <Field id={id("subject")} label={f.subject}>
        <select id={id("subject")} name="subject" defaultValue={preset ?? ""} className="field">
          <option value="">{f.subjectPlaceholder}</option>
          <option value={f.subjectOther}>{f.subjectOther}</option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field id={id("message")} label={f.message} className="sm:col-span-2">
        <textarea id={id("message")} name="message" rows={4} className="field resize-y" />
      </Field>
      <div className="sm:col-span-2">
        <Attachments id={id("attachments")} f={f} control={attach} />
        {errors.attachments && !attach.error && (
          <p role="alert" className="mt-2 text-[0.8rem] text-danger">
            {errors.attachments}
          </p>
        )}
      </div>
      <Field id={id("link")} label={f.link} error={errors.link} hint={f.linkHint} className="sm:col-span-2">
        <input
          id={id("link")}
          name="link"
          type="url"
          inputMode="url"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          dir="ltr"
          placeholder="https://"
          className="field text-start rtl:text-right"
          {...aria(id("link"), errors.link)}
        />
      </Field>
      <div className="sm:col-span-2">
        <Consent id={id("consent")} label={f.consent} error={errors.consent} />
      </div>
      {status === "error" && (
        <div className="sm:col-span-2">
          <ErrorFallback f={f} summary={summary} channel={channel} subject="Website enquiry" hasFiles={attach.files.length > 0} />
        </div>
      )}
      <div className="sm:col-span-2">
        <SubmitButton status={status} label={f.send} sending={f.sending} />
      </div>
    </form>
  );
}

/* ------------------------------ careers form ------------------------------ */

export function CareersForm({ locale, f, channel }: { locale: Locale; f: FormLabels; channel: Channel }) {
  const uid = useId();
  const { status, submit, reset } = useFormSubmit("careers", locale);
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const id = (name: string) => `${uid}-${name}`;

  function onFile(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0] ?? null;
    if (!picked) return setFile(null);
    if (!CV_EXTENSIONS.includes(extensionOf(picked.name)) || picked.size > CV_MAX_BYTES) {
      setErrors((e) => ({ ...e, cv: fmt(f.invalidFile, { mb: UPLOAD_MAX_MB }) }));
      event.target.value = "";
      return setFile(null);
    }
    setErrors((current) => {
      const next = { ...current };
      delete next.cv;
      return next;
    });
    setFile(picked);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next = validateContact(data, f);
    setErrors(next);
    if (Object.keys(next).length) return focusFirstInvalid(form, next);
    const v = (k: string) => String(data.get(k) ?? "");
    data.set("page", window.location.pathname);
    setSummary(summarise([[f.name, v("name")], [f.email, v("email")], [f.phone, v("phone")], [f.position, v("position")], [f.message, v("message")]]));
    await submit(data);
  }

  if (status === "success")
    return (
      <SuccessPanel
        title={f.successTitle}
        body={f.success}
        action={f.another}
        onReset={() => {
          setFile(null);
          reset();
        }}
      />
    );

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <Honeypot />
      <Field id={id("name")} label={f.name} error={errors.name}>
        <input id={id("name")} name="name" type="text" autoComplete="name" className="field" {...aria(id("name"), errors.name)} />
      </Field>
      <Field id={id("email")} label={f.email} error={errors.email}>
        <input id={id("email")} name="email" type="email" autoComplete="email" inputMode="email" dir="ltr" className="field text-start rtl:text-right" {...aria(id("email"), errors.email)} />
      </Field>
      <Field id={id("phone")} label={f.phone} error={errors.phone}>
        <PhoneField id={id("phone")} locale={locale} labels={f} error={errors.phone} />
      </Field>
      <Field id={id("position")} label={f.position}>
        <select id={id("position")} name="position" defaultValue={f.positions[0]} className="field">
          {f.positions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </Field>
      <Field id={id("message")} label={f.messageOptional} className="sm:col-span-2">
        <textarea id={id("message")} name="message" rows={3} className="field resize-y" />
      </Field>

      <div className="sm:col-span-2">
        <p className="t-label text-muted">{f.cv}</p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <label
            htmlFor={id("cv")}
            className="inline-flex h-12 cursor-pointer items-center gap-3 rounded-full border border-dashed border-line-strong px-6 text-[0.88rem] text-ink transition-colors duration-300 hover:border-accent hover:text-accent focus-within:border-accent"
          >
            <Paperclip aria-hidden strokeWidth={1.5} className="size-4" />
            <span className="max-w-[16rem] truncate" dir="auto">
              {file ? file.name : f.cv}
            </span>
            <input ref={fileInput} id={id("cv")} name="cv" type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="sr-only" {...aria(id("cv"), errors.cv)} />
          </label>
          {file && (
            <button
              type="button"
              onClick={() => {
                setFile(null);
                if (fileInput.current) fileInput.current.value = "";
              }}
              aria-label={f.cvChange}
              className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-danger hover:text-danger"
            >
              <X aria-hidden className="size-4" />
            </button>
          )}
        </div>
        {errors.cv ? (
          <p id={`${id("cv")}-error`} role="alert" className="mt-2 text-[0.8rem] text-danger">
            {errors.cv}
          </p>
        ) : (
          <p className="mt-2 text-[0.78rem] text-muted">{fmt(f.cvHint, { mb: UPLOAD_MAX_MB })}</p>
        )}
      </div>

      <div className="sm:col-span-2">
        <Consent id={id("consent")} label={f.consent} error={errors.consent} />
      </div>
      {status === "error" && (
        <div className="sm:col-span-2">
          <ErrorFallback f={f} summary={summary} channel={channel} subject="Job application" />
        </div>
      )}
      <div className="sm:col-span-2">
        <SubmitButton status={status} label={f.apply} sending={f.sending} />
      </div>
    </form>
  );
}
