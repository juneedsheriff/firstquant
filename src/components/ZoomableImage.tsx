"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  w: number;
  h: number;
  sizes: string;
  /** Keeps small images near their real size instead of stretching and blurring. */
  maxWidth?: number;
};

/**
 * A story image that fits within one screen (Website Corrections 2: tall campaign artworks were
 * running several screens long). Clicking it opens the full-size artwork in a scrollable viewer.
 */
export function ZoomableImage({ src, alt, w, h, sizes, maxWidth }: Props) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge: ${alt}`}
        className="group relative mx-auto block w-fit max-w-full cursor-zoom-in"
      >
        <Image
          src={src}
          alt={alt}
          width={w}
          height={h}
          sizes={sizes}
          style={maxWidth ? { maxWidth } : undefined}
          className="mx-auto h-auto max-h-[82svh] w-auto max-w-full rounded-2xl bg-mist md:rounded-xl"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-midnight/80 text-white opacity-80 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
          </svg>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the backdrop (the dialog itself, not the artwork) closes it.
          if (e.target === e.currentTarget) setOpen(false);
        }}
        className="m-0 h-[100svh] max-h-none w-screen max-w-none overflow-y-auto bg-midnight/95 p-0 backdrop:bg-midnight/80"
      >
        {open ? (
          <div className="relative mx-auto w-full max-w-6xl px-4 py-16 md:px-10" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
            <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1152px) 72rem, 100vw" className="mx-auto h-auto w-full rounded-xl" style={{ maxWidth: w }} />
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="fixed right-4 top-4 grid size-11 place-items-center rounded-full bg-white text-ink shadow-lg md:right-6 md:top-6"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
