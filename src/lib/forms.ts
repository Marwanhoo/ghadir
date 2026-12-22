"use client";

import { useCallback, useState } from "react";

import type { FormKind } from "./validation";

export type SubmitStatus = "idle" | "sending" | "success" | "error";

/** Posts a form to /api/contact and tracks its status. `submit` resolves to true once it has been delivered. */
export function useFormSubmit(kind: FormKind, locale: string) {
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const submit = useCallback(
    async (data: FormData): Promise<boolean> => {
      setStatus("sending");
      data.set("kind", kind);
      data.set("locale", locale);
      try {
        const res = await fetch("/api/contact", { method: "POST", body: data });
        const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
        const ok = Boolean(res.ok && json?.ok);
        setStatus(ok ? "success" : "error");
        return ok;
      } catch {
        setStatus("error");
        return false;
      }
    },
    [kind, locale],
  );

  return { status, submit, reset: () => setStatus("idle") };
}

/** Plain-text summary of a submission, used for the WhatsApp / email fallbacks. */
export function summarise(entries: [label: string, value: string][]): string {
  return entries
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`)
    .join("\n");
}

const SHRINK_ABOVE = 900 * 1024; // smaller pictures are sent as they are
const LONG_EDGE = 2400; // enough to read a photographed A4 page comfortably

/**
 * Phone cameras produce photographs of several megabytes. Before upload, a large picture is scaled to a
 * sensible size and saved as JPEG in the browser, so a handful of them still fit in one message.
 * Anything that cannot be decoded here (or would not get smaller) is returned untouched.
 */
export async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size <= SHRINK_ABOVE) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, LONG_EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.fillStyle = "#ffffff"; // JPEG has no transparency
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.jpg`, { type: "image/jpeg", lastModified: file.lastModified });
  } catch {
    return file;
  }
}
