import type { Metadata } from "next";
import Link from "next/link";
import {
  AirVent,
  ArrowRight,
  Hammer,
  Scissors,
  ShieldCheck,
  Smile,
  Sparkles,
  TreePine,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import CtaBlock from "@/components/CtaBlock";
import BeforeAfter from "@/components/mockups/BeforeAfter";
import PricingTiers from "@/components/PricingTiers";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const trades = [
  { Icon: TreePine, label: "Landscapers" },
  { Icon: UtensilsCrossed, label: "Restaurants" },
  { Icon: Hammer, label: "Contractors" },
  { Icon: Smile, label: "Dentists" },
  { Icon: Scissors, label: "Salons" },
  { Icon: AirVent, label: "HVAC & Repair" },
];

export const metadata: Metadata = {
  title: "Services & Pricing — Websites from $300",
  description:
    "Simple, honest website pricing: one-page sites from $300, multi-page SEO-ready sites from $900, and fully custom builds by quote. You own it outright — no subscriptions.",
  alternates: { canonical: "/services/" },
  openGraph: {
    title: "Services & Pricing — Websites from $300 | FoundOnlineNow",
    description:
      "One-page sites from $300, multi-page SEO-ready sites from $900, custom builds by quote. You own it outright.",
    url: "/services/",
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* intro */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50rem_28rem_at_80%_-10%,#DBEAFE66,transparent)]"
          aria-hidden="true"
        />
        <div className="container-site pb-4 pt-16 sm:pt-20">
          <SectionHeading
            eyebrow="Services & Pricing"
            title="Whatever your business needs, we build sites that get you found"
            lede="Three straightforward tiers. Every price is a starting point — your free quote comes with a real recommendation for your situation, not a hard sell."
          />
        </div>
      </section>

      {/* tiers */}
      <section className="container-site py-14 sm:py-16" aria-label="Pricing tiers">
        <PricingTiers />
        <Reveal className="mt-10">
          <p className="mx-auto flex max-w-2xl items-start justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-4 text-center text-sm leading-relaxed text-muted shadow-soft sm:items-center">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand sm:mt-0" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-ink">
                Our guarantee:
              </strong>{" "}
              revisions are included until your site feels right — and you own
              it outright the day it launches.
            </span>
          </p>
        </Reveal>
      </section>

      {/* who we build for */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="max-w-xl">
              <p className="eyebrow">Who we help</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Built for the businesses that keep towns running
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                Landscapers, restaurants, contractors, dentists, salons, HVAC
                and repair companies — the businesses people search for every
                day. If your customers are typing “near me” into Google, we
                make sure you&apos;re the answer. And we work with businesses
                nationwide and worldwide, from single-owner shops to larger
                companies that need something custom.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              {/* PHOTO UPGRADE (v2): once the chef + landscaper photos are
                  added to /public/images, swap this grid for two
                  <PlaceholderImage src="/images/chef.jpg" …/> images —
                  see README "How to swap images". */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {trades.map(({ Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-3 rounded-3xl border border-slate-200/80 bg-canvas px-4 py-7 text-center shadow-soft"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft">
                      <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* before / after */}
      <section className="container-site py-16 sm:py-24">
        <SectionHeading
          eyebrow="The difference it makes"
          title="From invisible to in-demand"
          lede="An outdated site doesn't just look bad — it actively costs you customers. Here's what a rebuild changes."
        />
        <Reveal className="mt-14">
          <BeforeAfter />
        </Reveal>
      </section>

      {/* care plan + custom projects */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft">
                <Wrench className="h-6 w-6 text-brand" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
                Optional Care Plan
              </h2>
              <p className="mt-1 text-sm font-semibold text-brand-deep">
                From ~$29/mo · Clearly optional, never required
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                You own your site outright — no subscription needed. But if
                you&apos;d rather never touch the technical side, our optional
                Care Plan handles hosting, your domain, security, and small
                updates for one flat monthly fee. It includes about two small
                edits a month (larger changes are quoted separately). Cancel
                anytime and take your site with you.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card h-full">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft">
                <Sparkles className="h-6 w-6 text-brand" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
                Bigger, custom projects?
              </h2>
              <p className="mt-1 text-sm font-semibold text-brand-deep">
                E-commerce · Booking · Fully custom builds
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Need e-commerce, booking systems, member areas, or something
                fully custom? We build those too — for larger companies and
                ambitious projects that need more than a template ever could.
                Tell us what you&apos;re imagining and we&apos;ll scope it
                honestly.
              </p>
              <Link
                href="/contact/?context=custom-project"
                className="mt-6 inline-flex items-center gap-2 rounded-md font-semibold text-brand-deep"
              >
                Let&apos;s talk
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
