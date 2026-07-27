import Link from "next/link";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";

/**
 * The three pricing tiers. "Starting at" pricing on purpose — the free
 * quote is the sales conversation; these anchor expectations.
 */

const tiers = [
  {
    name: "Starter",
    promise: "Get Online",
    price: "Starting at $300",
    blurb:
      "For businesses that just need to exist online — and be found when customers look.",
    features: [
      "One-page website, designed for you",
      "Looks great on phones, tablets & desktops",
      "Contact form that goes straight to your inbox",
      "Basic SEO setup so Google can find you",
      "You own it outright — no subscriptions",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    promise: "Get Found",
    price: "Starting at $900",
    blurb:
      "The full storefront: a multi-page site built to rank and win customers.",
    features: [
      "Multi-page site: services, about, gallery, contact",
      "Stronger SEO, structured around your customers' searches",
      "Google Business Profile setup",
      "Revisions included until it feels right",
      "You own it outright — no subscriptions",
    ],
    highlighted: true,
  },
  {
    name: "Premium / Custom",
    promise: "Stand Out",
    price: "By quote — from $2,500",
    blurb:
      "Custom design and specialty features for larger or more ambitious projects.",
    features: [
      "Fully custom design, built around your brand",
      "Specialty features: booking, e-commerce, custom functionality",
      "For larger companies and ambitious projects",
      "Direct collaboration from concept to launch",
      "You own it outright — no subscriptions",
    ],
    highlighted: false,
  },
];

export default function PricingTiers() {
  return (
    <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
      {tiers.map((tier, i) => (
        <Reveal key={tier.name} delay={i * 0.08} className="h-full">
          <article
            className={`relative flex h-full flex-col rounded-3xl border bg-white p-8 ${
              tier.highlighted
                ? "border-brand shadow-lifted ring-1 ring-brand"
                : "border-slate-200/80 shadow-soft"
            }`}
          >
            {tier.highlighted && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1.5 text-xs font-bold text-white shadow-soft">
                Most Popular
              </span>
            )}
            <p className="eyebrow">{tier.name}</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
              {tier.promise}
            </h3>
            <p className="mt-2 text-lg font-semibold text-brand-deep">
              {tier.price}
            </p>
            <p className="mt-3 leading-relaxed text-muted">{tier.blurb}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm leading-relaxed text-ink">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/contact/"
              className={`${
                tier.highlighted ? "btn-primary" : "btn-secondary"
              } mt-8 w-full`}
            >
              Get a Free Quote
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
