"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, site } from "@/lib/config";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-500/20 bg-emerald-950">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" aria-label="SafeSquare home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm font-medium text-ivory-100/90 hover:text-gold-300">
              {n.label}
            </Link>
          ))}
          <a href={site.waLink()} className="btn btn-gold !min-h-[42px] !px-5 text-sm">WhatsApp</a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-ivory-50 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="relative block h-4 w-6">
            <span className={`absolute left-0 h-0.5 w-6 bg-current transition-all ${open ? "top-2 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-2 h-0.5 w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-6 bg-current transition-all ${open ? "top-2 -rotate-45" : "top-4"}`} />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-16 z-30 bg-emerald-950 transition-all duration-300 lg:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <nav className="container-x flex h-full flex-col overflow-y-auto pb-8 pt-4" aria-label="Mobile">
          <Link href="/properties" onClick={() => setOpen(false)} className="btn btn-gold mb-4 w-full">
            Explore Properties
          </Link>
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[56px] items-center border-b border-white/10 font-serif text-2xl text-ivory-50"
            >
              {n.label}
            </Link>
          ))}
          <div className="mt-auto space-y-3 pt-8">
            <a href={site.waLink()} className="btn btn-wa w-full">WhatsApp Us</a>
            {site.phones.map((p) => (
              <a key={p} href={site.tel(p)} className="btn btn-outline w-full">
                Call {site.phoneDisplay(p)}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
