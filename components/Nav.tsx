"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import ScrollProgress from "@/components/motion/ScrollProgress";
import { flags } from "@/lib/site";

const links = [
  { href: "/services/", label: "Services" },
  // Work page is built but hidden until real client projects exist
  // (flip flags.showWork in lib/site.ts to publish it).
  ...(flags.showWork ? [{ href: "/work/", label: "Work" }] : []),
  { href: "/#how-it-works", label: "Process" },
  { href: "/about/", label: "About" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-canvas/85 backdrop-blur-md">
      <ScrollProgress />
      <nav
        className="container-site flex h-16 items-center justify-between gap-4"
        aria-label="Main"
      >
        <Link
          href="/"
          className="rounded-lg"
          aria-label="FoundOnlineNow — home"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-md text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact/" className="btn-primary px-5 py-2.5">
            Get a Free Quote
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200/70 bg-canvas md:hidden"
        >
          <ul className="container-site flex flex-col gap-1 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-brand-soft/50"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact/"
                className="btn-primary w-full"
                onClick={() => setOpen(false)}
              >
                Get a Free Quote
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
