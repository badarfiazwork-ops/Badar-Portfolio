"use client";

import { useEffect } from "react";

/** What animates in on scroll, and how. */
const reveals: [string, string][] = [
  ["up", "main h2, main h3, main .lead, main h4.sub, .section-lead"],
  ["side", ".work-index li, .contributions > div, .ledger li, .jobs li li, .study li, .job-when, .about-facts > div"],
  ["pop", ".expertise dd li"],
  ["burst", ".screens li"],
  ["flip", ".shots, .finance-shots"],
  ["photo", ".portrait"],
];

/**
 * Plays each element in the first time it is scrolled to. Elements are only hidden
 * by this script, so without it (or with reduced motion) everything is simply there.
 */
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new IntersectionObserver(
      (entries) =>
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            // Things arriving together follow one another.
            // The three app screens take turns, so each arrival is seen.
            const gap = el.dataset.reveal === "wait-burst" ? 160 : 50;
            el.style.setProperty("--d", `${Math.min(i, 6) * gap}ms`);
            el.dataset.reveal = el.dataset.reveal!.replace("wait-", "in-");
            seen.unobserve(el);
          }),
      { rootMargin: "0px 0px -8% 0px" },
    );

    // Leave nothing behind once it has played, so hover and layout behave normally.
    const done = (e: AnimationEvent) => {
      const el = e.target as HTMLElement;
      if (el.dataset?.reveal?.startsWith("in-")) delete el.dataset.reveal;
    };
    document.addEventListener("animationend", done);

    for (const [kind, selector] of reveals) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        // What is already on screen stays put.
        if (el.getBoundingClientRect().top < innerHeight) return;
        el.dataset.reveal = `wait-${kind}`;
        seen.observe(el);
      });
    }

    return () => {
      seen.disconnect();
      document.removeEventListener("animationend", done);
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => delete el.dataset.reveal);
    };
  }, []);

  return <div className="progress" aria-hidden="true" />;
}
