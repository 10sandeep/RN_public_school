"use client";

import { useRef, useState } from "react";
import { navLinks } from "@/content/school";

/** Links in a row on wide screens, behind a Menu button on small ones. */
export function MainNav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="contents"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
        className="min-h-11 cursor-pointer rounded-full bg-sun px-5 font-semibold text-ink hover:bg-[#ffd95e] nav:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="main-nav"
        aria-label="Main"
        className={`${open ? "max-nav:grid" : "max-nav:hidden"} absolute inset-x-0 top-full grid-cols-2 bg-navy pt-3 gutter pb-4.5 nav:static nav:flex nav:bg-transparent nav:p-0`}
      >
        {navLinks.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="flex min-h-11 items-center rounded-lg px-3.25 text-[15.5px] font-medium whitespace-nowrap hover:bg-white/13"
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
