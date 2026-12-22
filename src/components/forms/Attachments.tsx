"use client";

import { useEffect, useRef, useState } from "react";
import type { DragEvent } from "react";
import { CircleAlert, FileText, LoaderCircle, Paperclip, X } from "lucide-react";
import type { Dictionary } from "@/content/en";
import { shrinkImage } from "@/lib/forms";
import { cn, fmt } from "@/lib/utils";
import { ATTACH_ACCEPT, ATTACH_EXTENSIONS, ATTACH_MAX_FILES, ATTACH_TYPES, UPLOAD_MAX_BYTES, UPLOAD_MAX_MB, extensionOf, formatBytes } from "@/lib/validation";

type Labels = Dictionary["forms"];
type Item = { id: string; file: File; preview?: string };

const attachable = (file: File) => ATTACH_EXTENSIONS.includes(extensionOf(file.name)) && (!file.type || ATTACH_TYPES.includes(file.type));
const carriesFiles = (event: DragEvent) => Array.from(event.dataTransfer?.types ?? []).includes("Files");

/**
 * The files a visitor attaches to an enquiry: PDFs and pictures, a few at a time.
 * Returned `dropzone` handlers go on the <form>, so files can be dropped anywhere on it.
 */
export function useAttachments(f: Labels) {
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const depth = useRef(0);
  const sequence = useRef(0);
  const latest = useRef<Item[]>([]);

  useEffect(() => {
    latest.current = items;
  }, [items]);

  // release the thumbnails when the form goes away
  useEffect(
    () => () => {
      for (const item of latest.current) if (item.preview) URL.revokeObjectURL(item.preview);
    },
    [],
  );

  async function add(list: FileList | File[] | null | undefined) {
    const incoming = Array.from(list ?? []);
    if (!incoming.length) return;
    let problem = "";

    const accepted = incoming.filter(attachable);
    if (accepted.length < incoming.length) problem = f.attachType;

    const room = ATTACH_MAX_FILES - items.length;
    if (accepted.length > room) {
      problem = fmt(f.attachTooMany, { count: ATTACH_MAX_FILES });
      accepted.length = Math.max(0, room);
    }

    setBusy(true);
    const prepared = await Promise.all(accepted.map(shrinkImage));
    setBusy(false);

    let total = items.reduce((sum, item) => sum + item.file.size, 0);
    const added: Item[] = [];
    for (const file of prepared) {
      if (total + file.size > UPLOAD_MAX_BYTES) {
        problem = fmt(f.attachTooLarge, { mb: UPLOAD_MAX_MB });
        continue;
      }
      total += file.size;
      sequence.current += 1;
      added.push({
        id: `file-${sequence.current}`,
        file,
        preview: /^image\/(jpeg|png|webp)$/.test(file.type) ? URL.createObjectURL(file) : undefined,
      });
    }
    setItems((current) => [...current, ...added]);
    setError(problem);
  }

  function remove(id: string) {
    const gone = items.find((item) => item.id === id);
    if (gone?.preview) URL.revokeObjectURL(gone.preview);
    setItems((current) => current.filter((item) => item.id !== id));
    setError("");
  }

  function clear() {
    for (const item of items) if (item.preview) URL.revokeObjectURL(item.preview);
    setItems([]);
    setError("");
  }

  const dropzone = {
    onDragEnter: (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      depth.current += 1;
      setDragging(true);
    },
    onDragLeave: (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      depth.current = Math.max(0, depth.current - 1);
      if (depth.current === 0) setDragging(false);
    },
    onDragOver: (event: DragEvent) => {
      if (carriesFiles(event)) event.preventDefault();
    },
    onDrop: (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      event.preventDefault();
      depth.current = 0;
      setDragging(false);
      void add(event.dataTransfer.files);
    },
  };

  return { files: items.map((item) => item.file), items, error, busy, dragging, add, remove, clear, dropzone };
}

export type AttachmentsControl = ReturnType<typeof useAttachments>;

export function Attachments({ id, f, control }: { id: string; f: Labels; control: AttachmentsControl }) {
  const { items, error, busy, dragging, add, remove } = control;
  const full = items.length >= ATTACH_MAX_FILES;

  return (
    <div>
      <p className="t-label text-muted">{f.attachments}</p>
      <div
        className={cn(
          "mt-3 rounded-2xl border border-dashed p-4 transition-colors duration-300 sm:p-5",
          dragging ? "border-accent bg-accent/[0.07]" : "border-line-strong",
        )}
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <label
            htmlFor={id}
            className={cn(
              "inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full border border-line-strong px-5 text-[0.88rem] text-ink transition-colors duration-300 focus-within:border-accent lang-ar:text-[0.95rem]",
              full || busy ? "pointer-events-none opacity-50" : "cursor-pointer hover:border-accent hover:text-accent-ink",
            )}
          >
            {busy ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : <Paperclip aria-hidden strokeWidth={1.5} className="size-4" />}
            <span>{busy ? f.attachProcessing : f.attach}</span>
            <input
              id={id}
              type="file"
              multiple
              accept={ATTACH_ACCEPT}
              disabled={full || busy}
              onChange={(event) => {
                void add(event.target.files);
                event.target.value = ""; // so the same file can be picked again after it was removed
              }}
              aria-describedby={error ? `${id}-error` : `${id}-hint`}
              className="sr-only"
            />
          </label>
          <p id={`${id}-hint`} className="min-w-0 flex-1 basis-56 text-[0.8rem] leading-snug text-muted lang-ar:text-[0.86rem]">
            {dragging ? f.attachDrop : fmt(f.attachHint, { count: ATTACH_MAX_FILES, mb: UPLOAD_MAX_MB })}
          </p>
        </div>

        {items.length > 0 && (
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {items.map(({ id: key, file, preview }) => (
              <li key={key} className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-bg p-2">
                <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-sunken text-accent-ink">
                  {preview ? (
                    // a local preview of the visitor's own file — nothing for next/image to optimize
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={preview} alt="" className="size-full object-cover" />
                  ) : (
                    <FileText aria-hidden strokeWidth={1.4} className="size-5" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.88rem] leading-snug text-ink" dir="auto">
                    {file.name}
                  </span>
                  <span className="mt-0.5 block text-[0.74rem] leading-none text-muted">
                    <bdi dir="ltr">{formatBytes(file.size)}</bdi>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => remove(key)}
                  aria-label={`${f.attachRemove}: ${file.name}`}
                  className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-danger/10 hover:text-danger"
                >
                  <X aria-hidden className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-start gap-1.5 text-[0.8rem] leading-snug text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
