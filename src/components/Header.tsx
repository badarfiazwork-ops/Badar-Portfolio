"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      document.querySelector<HTMLElement>(".menu")?.focus();
    };
    // Close if the window widens past the mobile layout, where the menu button is hidden.
    const wide = window.matchMedia("(min-width: 761px)");
    const onWide = () => wide.matches && setOpen(false);
    const behind = document.getElementById("main");
    wide.addEventListener("change", onWide);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    behind?.setAttribute("inert", "");
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      behind?.removeAttribute("inert");
      document.body.style.overflow = "";
    };
  }, [open]);

  // Mark the section that crosses the middle of the screen.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="header-name" href="#top" onClick={() => setOpen(false)}>
          {site.name}
        </a>
        <button className="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href} aria-current={current === item.href ? "true" : undefined} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
