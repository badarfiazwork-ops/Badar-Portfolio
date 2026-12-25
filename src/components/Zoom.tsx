"use client";

import { useRef, useState, type ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "className"> & {
  src: string;
  alt: string;
  /** Classes for the clickable frame around the thumbnail. */
  className?: string;
  /** A larger file for the pop-up, if there is one. */
  full?: string;
};

/** A screenshot that opens full size in a dialog, swinging in and out. */
export function Zoom({ src, alt, className = "", full = src, ...img }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const byPointer = useRef(false);

  function show() {
    setOpen(true);
    ref.current?.showModal();
  }

  function hide() {
    // With motion turned off there is no animation to wait for.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.close();
    else ref.current?.classList.add("closing");
  }

  return (
    <>
      <button type="button" className={`zoom ${className}`} ref={opener}
        onClick={(e) => {
          byPointer.current = e.detail > 0;
          show();
        }}
        aria-label={`View full size: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" {...img} />
      </button>
      <dialog
        ref={ref}
        className="viewer"
        aria-label={alt}
        onClose={(e) => {
          e.currentTarget.classList.remove("closing");
          setOpen(false);
          // Mouse and touch users get no leftover focus box; keyboard users keep their place.
          if (byPointer.current) requestAnimationFrame(() => opener.current?.blur());
        }}
        onCancel={(e) => {
          e.preventDefault();
          hide();
        }}
        onClick={hide}
        onAnimationEnd={(e) => {
          if (e.currentTarget.classList.contains("closing")) e.currentTarget.close();
        }}
      >
        <button type="button" className="viewer-close">Close</button>
        {open && <img src={full} alt={alt} />}
      </dialog>
    </>
  );
}
