"use client";

import { useState, type ReactNode } from "react";

/** On phones, long lists start short and open on tap. Wider screens always show everything. */
export function More({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={open ? "collapsible open" : "collapsible"}>
      {children}
      <button type="button" className="more-button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Show less" : label}
      </button>
    </div>
  );
}
