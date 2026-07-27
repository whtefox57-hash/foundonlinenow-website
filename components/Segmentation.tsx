"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

/**
 * "Which best describes you?" — visitor-first segmentation tabs.
 * Each tab passes a context hint to the quote form via ?context=.
 */

const segments = [
  {
    id: "new-website",
    label: "I need a new website",
    heading: "Perfect — that's exactly who we help.",
    body: "We'll design and build a fast, modern site that puts your business on the map — and on Google — usually live within days. No tech skills needed on your end: you tell us about your business, we handle everything else.",
    audit: false,
  },
  {
    id: "redesign",
    label: "I need to redesign my site",
    heading: "A slow or dated site is quietly costing you customers.",
    body: "We'll rebuild it into something fast, modern, and easy to find — and unlike the big site builders, you'll own the result outright with no monthly platform fees. Want proof first? We'll review your current site free and show you exactly what's costing you customers.",
    audit: true,
  },
  {
    id: "rank-on-google",
    label: "I need to rank on Google",
    heading: "Showing up in search is exactly what we build for.",
    body: "Every site we ship is structured around the terms your customers actually type — fast, mobile-first, and built so Google understands you're the answer. If you're invisible in search today, that's fixable.",
    audit: false,
  },
] as const;

export default function Segmentation() {
  const [active, setActive] = useState<(typeof segments)[number]["id"]>(
    segments[0].id
  );
  const current = segments.find((s) => s.id === active) ?? segments[0];

  return (
    <section className="container-site py-16 sm:py-20" aria-label="Which best describes you?">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Which best describes you?
        </h2>

        <div
          role="tablist"
          aria-label="Which best describes you?"
          className="mt-8 flex flex-col gap-2 rounded-3xl border border-slate-200/80 bg-white p-2 shadow-soft sm:flex-row"
        >
          {segments.map((segment) => (
            <button
              key={segment.id}
              role="tab"
              id={`tab-${segment.id}`}
              aria-selected={active === segment.id}
              aria-controls={`panel-${segment.id}`}
              onClick={() => setActive(segment.id)}
              className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                active === segment.id
                  ? "bg-brand text-white shadow-soft"
                  : "text-muted hover:bg-brand-soft/50 hover:text-ink"
              }`}
            >
              {segment.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
          className="mt-6 rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-soft sm:p-10"
        >
          <h3 className="text-lg font-bold text-ink sm:text-xl">
            {current.heading}
          </h3>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted">
            {current.body}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/contact/?context=${current.id}`}
              className="btn-primary"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {current.audit && (
              <Link
                href="/contact/?context=free-audit"
                className="btn-secondary"
              >
                Get a Free Audit
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
