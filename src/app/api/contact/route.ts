import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import {
  ATTACH_KINDS,
  ATTACH_MAX_FILES,
  CV_KINDS,
  EMAIL_RE,
  FORM_KINDS,
  KIND_EXTENSION,
  REQUEST_MAX_BYTES,
  UPLOAD_MAX_BYTES,
  formatBytes,
  isPhone,
  normaliseLink,
  sniffFile,
  toLatinDigits,
  type FileKind,
  type FormKind,
} from "@/lib/validation";

/**
 * Receives every form on the site (contact, careers, setup planner, newsletter).
 *
 * Delivery:
 *  - RESEND_API_KEY + CONTACT_TO_EMAIL set → the submission is emailed through Resend, files attached.
 *  - otherwise, in development → it is written to .data/submissions.jsonl (files to .data/uploads/) so
 *    nothing is lost while building.
 *  - otherwise, in production → 503 "not_configured"; the forms then offer WhatsApp / email instead.
 */

const SUBJECTS: Record<FormKind, string> = {
  contact: "New enquiry from the website",
  careers: "New job application from the website",
  planner: "New business setup plan from the website",
  newsletter: "New newsletter subscriber",
};

const LABELS: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  nationality: "Nationality",
  company: "Company",
  subject: "Topic",
  position: "Position",
  activity: "Business activity",
  jurisdiction: "Jurisdiction",
  owners: "Owners",
  visas: "Visas required",
  office: "Office space",
  businessName: "Proposed business name",
  message: "Message",
  link: "Link",
  locale: "Site language",
  page: "Sent from",
};

// naive in-memory throttle: 6 submissions per 10 minutes per address
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 6;
const hits = new Map<string, number[]>();

function throttled(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

type Attachment = { filename: string; content: Buffer };
type Message = { kind: FormKind; subject: string; fields: [string, string][]; replyTo: string; attachments: Attachment[] };

async function deliver(message: Message): Promise<{ ok: true } | { ok: false; reason: string }> {
  const text = message.fields.map(([label, value]) => `${label}: ${value}`).join("\n");
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (key && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Lex Resolvo Website <onboarding@resend.dev>",
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: message.replyTo,
        subject: message.subject,
        text,
        attachments: message.attachments.length
          ? message.attachments.map((file) => ({ filename: file.filename, content: file.content.toString("base64") }))
          : undefined,
      }),
    });
    return res.ok ? { ok: true } : { ok: false, reason: "delivery_failed" };
  }

  if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), ".data");
    await fs.mkdir(path.join(dir, "uploads"), { recursive: true });
    const stamp = Date.now();
    const files: string[] = [];
    for (const [i, file] of message.attachments.entries()) {
      const name = `${stamp}-${i + 1}-${file.filename}`;
      await fs.writeFile(path.join(dir, "uploads", name), file.content);
      files.push(name);
    }
    const record = { at: new Date().toISOString(), kind: message.kind, subject: message.subject, fields: Object.fromEntries(message.fields), files };
    await fs.appendFile(path.join(dir, "submissions.jsonl"), `${JSON.stringify(record)}\n`);
    console.info(`[contact] stored locally (.data/submissions.jsonl): ${message.subject}`);
    return { ok: true };
  }

  return { ok: false, reason: "not_configured" };
}

const bad = (reason: string, status = 422, field?: string) => NextResponse.json({ ok: false, reason, field }, { status });

/**
 * Reads the multipart body, but never more than `cap` bytes of it: an oversized upload is refused
 * instead of being buffered into memory.
 */
async function readForm(request: Request, cap: number): Promise<FormData | "too_large" | "invalid"> {
  if (Number(request.headers.get("content-length") ?? 0) > cap) return "too_large";
  if (!request.body) return "invalid";
  let seen = 0;
  const capped = request.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        seen += chunk.byteLength;
        if (seen > cap) controller.error(new Error("too_large"));
        else controller.enqueue(chunk);
      },
    }),
  );
  try {
    return await new Response(capped, { headers: { "content-type": request.headers.get("content-type") ?? "" } }).formData();
  } catch {
    return seen > cap ? "too_large" : "invalid";
  }
}

/** Checks an uploaded file by its content (not its name) and gives it a safe name for the mailbox. */
async function readUpload(file: File, allowed: FileKind[], fallbackName: string): Promise<Attachment | null> {
  const content = Buffer.from(await file.arrayBuffer());
  const kind = sniffFile(content);
  if (!kind || !allowed.includes(kind)) return null;
  const stem = path.basename(file.name).replace(/\.[^.]*$/, "").replace(/[^\p{L}\p{N}._ -]+/gu, "_").trim().slice(0, 70);
  return { filename: `${stem || fallbackName}${KIND_EXTENSION[kind]}`, content };
}

export async function POST(request: Request) {
  const form = await readForm(request, REQUEST_MAX_BYTES);
  if (form === "too_large") return bad("too_large", 413);
  if (form === "invalid") return bad("invalid_body", 400);

  const kind = String(form.get("kind") ?? "") as FormKind;
  if (!FORM_KINDS.includes(kind)) return bad("invalid_kind", 400);

  // Honeypot: real visitors never fill this field. Pretend all is well.
  if (String(form.get("website") ?? "").trim()) return NextResponse.json({ ok: true });

  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (throttled(address)) return bad("too_many_requests", 429);

  const value = (name: string, max = 4000) => {
    const raw = form.get(name);
    return typeof raw === "string" ? raw.trim().slice(0, max) : "";
  };

  const email = value("email", 200);
  if (!EMAIL_RE.test(email)) return bad("invalid", 422, "email");

  const name = value("name", 120);
  if (kind !== "newsletter" && name.length < 2) return bad("invalid", 422, "name");

  const phone = toLatinDigits(value("phone", 40));
  if (phone && !isPhone(phone)) return bad("invalid", 422, "phone");

  const link = normaliseLink(value("link", 600));
  if (link === null) return bad("invalid", 422, "link");

  // files: one CV with a job application, a few documents or photographs with an enquiry
  const attachments: Attachment[] = [];
  const uploads = (field: string) => form.getAll(field).filter((entry): entry is File => entry instanceof File && entry.size > 0);
  if (kind === "careers") {
    const [cv, ...extra] = uploads("cv");
    if (cv) {
      const file = extra.length === 0 && cv.size <= UPLOAD_MAX_BYTES ? await readUpload(cv, CV_KINDS, "cv") : null;
      if (!file) return bad("invalid", 422, "cv");
      attachments.push(file);
    }
  } else if (kind === "contact") {
    const files = uploads("attachments");
    const total = files.reduce((sum, file) => sum + file.size, 0);
    if (files.length > ATTACH_MAX_FILES || total > UPLOAD_MAX_BYTES) return bad("invalid", 422, "attachments");
    for (const [i, entry] of files.entries()) {
      const file = await readUpload(entry, ATTACH_KINDS, `attachment-${i + 1}`);
      if (!file) return bad("invalid", 422, "attachments");
      attachments.push(file);
    }
  }

  const fields: [string, string][] = [];
  for (const [key, label] of Object.entries(LABELS)) {
    const v = key === "email" ? email : key === "name" ? name : key === "phone" ? phone : key === "link" ? link : value(key);
    if (v) fields.push([label, v]);
  }
  if (attachments.length) {
    fields.push(["Attachments", attachments.map((file) => `${file.filename} (${formatBytes(file.content.byteLength)})`).join(", ")]);
  }

  try {
    const result = await deliver({
      kind,
      subject: name ? `${SUBJECTS[kind]} — ${name}` : SUBJECTS[kind],
      fields,
      replyTo: email,
      attachments,
    });
    if (result.ok) return NextResponse.json({ ok: true });
    return bad(result.reason, result.reason === "not_configured" ? 503 : 502);
  } catch (error) {
    console.error("[contact] delivery error", error);
    return bad("delivery_failed", 502);
  }
}
