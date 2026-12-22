/** Validation rules shared by the browser forms and the /api/contact route. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^[+]?[\d\s().-]{7,20}$/;

/** Arabic keyboards and phone keypads often type ٠١٢٣ (or the Persian ۰۱۲۳): the same digits, as 0123. */
export const toLatinDigits = (value: string) =>
  value.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

/** A phone number as the forms send it ("+971 50 123 4567"): the right characters, and 7 to 15 digits in all. */
export function isPhone(value: string): boolean {
  if (!PHONE_RE.test(value)) return false;
  const digits = value.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
}

/**
 * A web address a visitor wants to share. Returns it with its scheme ("drive.google.com/x" becomes
 * "https://drive.google.com/x"), an empty string when nothing was typed, or null when it is not a link.
 */
export function normaliseLink(value: string): string | null {
  const raw = value.trim();
  if (!raw) return "";
  if (raw.length > 500 || /\s/.test(raw)) return null;
  const candidate = /^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(candidate);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    if (!/^[^.]+(\.[^.]+)+$/.test(url.hostname)) return null; // needs a dot: "example.com", not "example"
    return url.href;
  } catch {
    return null;
  }
}

/* ------------------------------ uploads ------------------------------ */

/**
 * Size allowed for the files of one submission (a CV, or all the attachments of an enquiry together).
 * The default of 4 MB keeps the whole request under the 4.5 MB body limit of serverless hosts such as
 * Vercel. On a Node server it can be raised with NEXT_PUBLIC_UPLOAD_MAX_MB (up to 25, the practical
 * ceiling for email attachments); the hints shown beside the fields follow this number.
 */
const configuredMb = Number(process.env.NEXT_PUBLIC_UPLOAD_MAX_MB);
export const UPLOAD_MAX_MB = Number.isFinite(configuredMb) && configuredMb >= 1 ? Math.min(25, Math.floor(configuredMb)) : 4;
export const UPLOAD_MAX_BYTES = UPLOAD_MAX_MB * 1024 * 1024;

/** What the server accepts for a whole request: the files plus the text fields and multipart framing. */
export const REQUEST_MAX_BYTES = UPLOAD_MAX_BYTES + 256 * 1024;

// careers form: one CV
export const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const CV_EXTENSIONS = [".pdf", ".doc", ".docx"];
export const CV_MAX_BYTES = UPLOAD_MAX_BYTES;

// contact form: supporting documents and photographs
export const ATTACH_MAX_FILES = 5;
export const ATTACH_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"];
export const ATTACH_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
/** For the file picker: PDFs and any image (phones then offer the camera and the photo library). */
export const ATTACH_ACCEPT = ".pdf,application/pdf,image/*";

export const extensionOf = (name: string) => {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot).toLowerCase();
};

export type FileKind = "pdf" | "jpeg" | "png" | "webp" | "heif" | "doc" | "docx";

const ascii = (bytes: Uint8Array, start: number, end: number) => String.fromCharCode(...bytes.subarray(start, end));

/** Identifies a file by its first bytes, whatever its name claims. Null when it is none of the accepted kinds. */
export function sniffFile(bytes: Uint8Array): FileKind | null {
  if (bytes.length < 12) return null;
  if (ascii(bytes, 0, 1024).includes("%PDF-")) return "pdf";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpeg";
  if (bytes[0] === 0x89 && ascii(bytes, 1, 4) === "PNG") return "png";
  if (ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") return "webp";
  if (ascii(bytes, 4, 8) === "ftyp" && ["heic", "heix", "hevc", "hevx", "heim", "heis", "mif1", "msf1"].includes(ascii(bytes, 8, 12))) return "heif";
  if (bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0) return "doc"; // legacy Office container
  if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) return "docx"; // zip container
  return null;
}

export const CV_KINDS: FileKind[] = ["pdf", "doc", "docx"];
export const ATTACH_KINDS: FileKind[] = ["pdf", "jpeg", "png", "webp", "heif"];
export const KIND_EXTENSION: Record<FileKind, string> = { pdf: ".pdf", jpeg: ".jpg", png: ".png", webp: ".webp", heif: ".heic", doc: ".doc", docx: ".docx" };

/** "1.2 MB" / "340 KB" — latin digits in both languages, like every other figure on the site. */
export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1).replace(/\.0$/, "")} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export const FORM_KINDS = ["contact", "careers", "planner", "newsletter"] as const;
export type FormKind = (typeof FORM_KINDS)[number];
