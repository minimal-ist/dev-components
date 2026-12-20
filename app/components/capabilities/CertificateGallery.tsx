import { FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { Certificate } from "~/data/offerings";
import { asset } from "~/lib/asset";

/**
 * Certificates as thumbnails. An image opens enlarged in a dialog (Esc, the
 * backdrop or Close dismiss it); a PDF opens in a new tab.
 */
export function CertificateGallery({ items }: { items: Certificate[] }) {
  const [open, setOpen] = useState<Certificate | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <ul className="grid gap-px bg-steel-300 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const card =
            "group flex h-full w-full flex-col items-center gap-4 bg-sheet-raised p-6 text-center transition-colors hover:bg-sheet";
          const preview = item.src ? (
            <img
              src={asset(item.src)}
              alt=""
              width={item.width}
              height={item.height}
              loading="lazy"
              className="h-40 w-full object-contain"
            />
          ) : (
            <FileText className="size-16 text-steel-500" aria-hidden="true" />
          );
          const label = (
            <span className="text-base font-semibold text-ink">
              {item.title}
              <span className="mt-1 block text-sm font-normal text-accent-ink">
                {item.pdf ? "Open PDF" : "Click to enlarge"}
              </span>
            </span>
          );

          return (
            <li key={item.title} className="flex">
              {item.pdf ? (
                <a
                  href={asset(item.pdf)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={card}
                >
                  {preview}
                  {label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpen(item)}
                  className={card}
                >
                  {preview}
                  {label}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(null);
        }}
        aria-label={open?.title ?? "Certificate"}
        className="m-auto max-h-[92vh] w-[min(92vw,56rem)] bg-sheet p-4 backdrop:bg-ink-deep/80 sm:p-6"
      >
        {open?.src ? (
          <div className="flex flex-col gap-4">
            <img
              src={asset(open.src)}
              alt={open.title}
              className="max-h-[75vh] w-full object-contain"
            />
            <div className="flex items-center justify-between gap-4">
              <p className="text-base font-semibold text-ink">{open.title}</p>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="min-h-11 border border-steel-400 px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
