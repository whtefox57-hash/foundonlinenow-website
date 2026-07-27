import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WorkGrid from "@/components/WorkGrid";
import { flags } from "@/lib/site";

/**
 * HIDDEN UNTIL READY: the full portfolio page is built, but stays
 * unpublished until flags.showWork (lib/site.ts) is flipped to true —
 * which also adds "Work" to the nav and footer. Until then the route
 * renders a friendly, noindexed teaser in case anyone lands here.
 */

export const metadata: Metadata = {
  title: "Our Work — Real Businesses, Real Results",
  description:
    "Websites we've built for real businesses — and the results that followed: more calls, more bookings, better Google rankings.",
  alternates: { canonical: "/work/" },
  // Keep the page out of search engines until it's published.
  robots: flags.showWork ? undefined : { index: false, follow: false },
};

export default function WorkPage() {
  if (!flags.showWork) {
    return (
      <section className="container-site flex min-h-[55vh] items-center justify-center py-20">
        <Reveal className="max-w-lg text-center">
          <p className="eyebrow">Coming soon</p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Our portfolio is on its way
          </h1>
          <p className="mt-4 leading-relaxed text-muted">
            We&apos;re gathering fresh client launches to show here. In the
            meantime, the best way to see what we&apos;d build for you is to
            ask — quotes are free.
          </p>
          <Link href="/contact/" className="btn-primary mt-8">
            Get a Free Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    );
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50rem_28rem_at_50%_-10%,#DBEAFE66,transparent)]"
          aria-hidden="true"
        />
        <div className="container-site pb-2 pt-16 sm:pt-20">
          <SectionHeading
            eyebrow="Our work"
            title="Real businesses, real results"
            lede="A few of the sites we've built — and what happened after they went live."
          />
        </div>
      </section>
      <WorkGrid standalone />
      <section className="container-site pb-20 text-center">
        <Reveal>
          <Link href="/contact/" className="btn-primary px-7 py-3.5 text-base">
            Get a Free Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
