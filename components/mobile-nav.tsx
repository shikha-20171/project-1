"use client";

import { useState } from "react";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#programs", label: "Programmes" },
  { href: "#strengths", label: "Why JG" },
  { href: "#leaders", label: "Leadership" },
  { href: "#campus", label: "Campus" },
  { href: "#partners", label: "Partners" },
  { href: "#admissions", label: "Admissions" },
  { href: "#stories", label: "Stories" },
  { href: "#contact", label: "Contact" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => setOpen((current) => !current)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/80 text-2xl text-ink"
      >
        {open ? "×" : "≡"}
      </button>

      {open ? (
        <div className="absolute left-0 right-0 top-[calc(100%+1rem)] rounded-[1.75rem] border border-white/70 bg-white/95 p-5 shadow-card backdrop-blur">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-ink/80 transition hover:bg-sand"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#apply"
              onClick={() => setOpen(false)}
              className="rounded-2xl bg-ink px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Book a Visit
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
