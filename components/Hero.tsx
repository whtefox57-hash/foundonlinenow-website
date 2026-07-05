import Link from "next/link";
import { Clock, KeyRound, WalletMinimal } from "lucide-react";
import HeroMockup from "@/components/mockups/HeroMockup";
import Reveal from "@/components/Reveal";
import { flags } from "@/lib/site";

// Honest, capability-based trust items — no invented client numbers.
const trustItems = [
  { Icon: Clock, text: "Built in days, not months" },
  { Icon: KeyRound, text: "You own it outright" },
  { Icon: WalletMinimal, text: "No monthly subscriptions" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft blue gradient wash (hero only) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_32rem_at_15%_-10%,#DBEAFE66,transparent),radial-gradient(50rem_30rem_at_95%_10%,#BFDBFE4D,transparent)]"
        aria-hidden="true"
      />

      <div className="container-site grid items-center gap-14 pb-20 pt-16 lg:grid-cols-2 lg:gap-10 lg:pb-28 lg:pt-24">
        <Reveal className="max-w-xl">
          <p className="eyebrow">Web design · SEO · Nationwide</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            Get Your Business{" "}
            <span className="text-brand">Found Online.</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">
            We build fast, modern, SEO-ready websites that turn searches into
            customers — usually live in days.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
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

          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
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
        </Reveal>

        <Reveal delay={0.15} className="lg:pl-4">
          <HeroMockup />
          <p className="sr-only">
            Example of a website we build: a restaurant site for Laurel &amp;
            Oak Kitchen, shown in a browser with a 4.8-star Google review card
            and a confirmed online reservation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
