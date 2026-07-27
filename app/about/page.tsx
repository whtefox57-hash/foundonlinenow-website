import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { LogoSymbol } from "@/components/Logo";
import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Why We Build Websites That Get Found",
  description:
    "FoundOnlineNow builds fast, modern, affordable websites for businesses that deserve to be found online — built to rank, delivered in days, owned outright.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About FoundOnlineNow — Websites That Get Found",
    description:
      "Clean design, built to rank, delivered in days — and you own it outright.",
    url: "/about/",
  },
};

const differences = [
  "You own your site outright — it's yours, forever",
  "No lock-in, no required subscriptions",
  "Built and live in days, not months",
  "Honest pricing, quoted up front",
  "Every site built to be found on Google",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(48rem_28rem_at_15%_-10%,#DBEAFE66,transparent)]"
          aria-hidden="true"
        />
        <div className="container-site grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal className="max-w-xl">
            <p className="eyebrow">About</p>
            <SplitReveal
              as="h1"
              className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-[3.4rem]"
            >
              Great businesses deserve to be found.
            </SplitReveal>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                I build fast, modern, affordable websites for businesses that
                deserve to be found online. Too many great local businesses
                are invisible on Google — or stuck paying monthly fees for a
                site they don&apos;t even own.
              </p>
              <p>
                I do it differently: clean design, built to rank, delivered in
                days — and you own it outright. No lock-in, no jargon, no
                surprises. Just a website that brings customers through the
                door, whether you&apos;re a one-truck landscaping crew or a
                growing company that needs something fully custom.
              </p>
            </div>

            <h2 className="mt-10 font-display text-xl font-bold text-ink">
              How we&apos;re different
            </h2>
            <ul className="mt-4 space-y-3">
              {differences.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft">
                    <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/contact/" className="btn-primary px-7 py-3.5 text-base">
                Get a Free Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="rounded-md text-sm font-semibold text-brand-deep"
              >
                or say hello: {site.email}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative mx-auto max-w-sm">
              <div
                className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand-soft/60 blur-2xl"
                aria-hidden="true"
              />
              {/* PHOTO UPGRADE (v2): swap this branded panel for a real
                  founder headshot — drop the photo at
                  /public/images/founder.jpg and replace this div with
                  <PlaceholderImage src="/images/founder.jpg"
                  alt="Portrait of the founder of FoundOnlineNow"
                  label="" className="aspect-[4/5] w-full rounded-[2rem]
                  shadow-card" /> */}
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-6 rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-white via-brand-soft/40 to-brand-softer/50 shadow-card">
                <LogoSymbol className="h-24 w-24" />
                <div className="text-center">
                  <p className="text-lg font-extrabold tracking-tight text-ink">
                    <span className="text-brand">Found</span>OnlineNow
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Independent web design studio
                  </p>
                </div>
              </div>
              <p className="mt-4 text-center text-sm text-muted">
                Founder, {site.name}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
