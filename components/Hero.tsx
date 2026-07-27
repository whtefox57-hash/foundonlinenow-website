"use client";

import Link from "next/link";
import { useRef } from "react";
import { Clock, KeyRound, WalletMinimal } from "lucide-react";
import { useGSAP } from "@gsap/react";
import HeroMockup from "@/components/mockups/HeroMockup";
import {
  gsap,
  SplitText,
  prefersReducedMotion,
} from "@/components/motion/gsapSetup";
import { flags } from "@/lib/site";

// Honest, capability-based trust items — no invented client numbers.
const trustItems = [
  { Icon: Clock, text: "Built in days, not months" },
  { Icon: KeyRound, text: "You own it outright" },
  { Icon: WalletMinimal, text: "No monthly subscriptions" },
];

export default function Hero() {
  const root = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !root.current) return;
      const q = gsap.utils.selector(root);

      // Orchestrated entrance: headline lines rise out of a mask, then
      // the supporting cast follows, then the mockup settles in.
      document.fonts?.ready.then(() => {
        const headline = q("[data-hero-headline]")[0];
        if (!headline) return;
        const split = SplitText.create(headline, {
          type: "lines",
          mask: "lines",
        });
        gsap
          .timeline()
          .from(split.lines, {
            yPercent: 115,
            duration: 1,
            stagger: 0.11,
            ease: "power4.out",
          })
          .from(
            q("[data-hero-fade]"),
            {
              y: 22,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.09,
              ease: "power2.out",
            },
            "-=0.55"
          )
          .from(
            q("[data-hero-mockup]"),
            { y: 44, autoAlpha: 0, duration: 0.9, ease: "power2.out" },
            "-=0.65"
          );
      });

      // Gentle parallax: the mockup drifts up slower than the page.
      gsap.to(q("[data-hero-mockup]"), {
        y: -56,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative overflow-hidden">
      {/* soft blue gradient wash (hero only) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_32rem_at_15%_-10%,#DBEAFE66,transparent),radial-gradient(50rem_30rem_at_95%_10%,#BFDBFE4D,transparent)]"
        aria-hidden="true"
      />

      <div className="container-site grid items-center gap-14 pb-20 pt-16 lg:grid-cols-2 lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="max-w-xl">
          <p data-hero-fade className="eyebrow">
            Web design · SEO · Nationwide
          </p>
          <h1
            data-hero-headline
            className="mt-4 font-display text-[2.7rem] font-bold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.3rem]"
          >
            Get Your Business
            <br />
            <span className="text-brand">Found Online.</span>
          </h1>
          <p
            data-hero-fade
            className="mt-6 text-lg leading-relaxed text-muted sm:text-xl"
          >
            We build fast, modern, SEO-ready websites that turn searches into
            customers — usually live in days.
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn-primary px-7 py-3.5 text-base">
              Get a Free Quote
            </Link>
            {flags.showWork ? (
              <Link href="/work/" className="btn-secondary px-7 py-3.5 text-base">
                See Our Work
              </Link>
            ) : (
              /* Swaps to "See Our Work" → /work/ when flags.showWork is on */
              <Link
                href="/services/"
                className="btn-secondary px-7 py-3.5 text-base"
              >
                See Pricing &amp; Services
              </Link>
            )}
          </div>

          <ul data-hero-fade className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
            {trustItems.map(({ Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-2 text-sm font-medium text-muted"
              >
                <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div data-hero-mockup className="lg:pl-4">
          <HeroMockup />
          <p className="sr-only">
            Example of a website we build: a restaurant site for Laurel &amp;
            Oak Kitchen, shown in a browser with a 4.8-star Google review card
            and a confirmed online reservation.
          </p>
        </div>
      </div>
    </section>
  );
}
