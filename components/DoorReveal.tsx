"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/components/motion/gsapSetup";

/**
 * THE SIGNATURE — a scroll-driven door reveal.
 *
 * A hard truth ("Most businesses are invisible online.") sits on two
 * deep-navy panels. As you scroll, the section pins and the panels swing
 * open like doors (3D rotateY, scrubbed to scroll), light spills through
 * the seam, and the payoff appears: "Yours won't be." A giant ghost
 * wordmark ("GET FOUND") is split across the two panels, so the words
 * physically break apart as the doors open — being found, staged as
 * a scroll moment.
 *
 * Reduced-motion users get the same content as two calm static blocks.
 */

function GhostWord({ shift }: { shift: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 w-[200%] ${
        shift ? "-left-full" : "left-0"
      } flex items-center justify-center`}
    >
      <span className="whitespace-nowrap font-display text-[17vw] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(148,183,255,0.10)]">
        GET FOUND
      </span>
    </div>
  );
}

export default function DoorReveal() {
  const root = useRef<HTMLDivElement | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !root.current) return;
      const q = gsap.utils.selector(root);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=260%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(q("[data-door-phrase]"), { scale: 1.04, duration: 0.18 })
        .to(q("[data-door-hint]"), { autoAlpha: 0, duration: 0.06 }, 0.04)
        .to(
          q("[data-door-phrase]"),
          { autoAlpha: 0, y: -48, duration: 0.14, ease: "power1.in" },
          0.18
        )
        .to(
          q("[data-door-seam]"),
          { opacity: 1, duration: 0.1 },
          0.16
        )
        .to(
          q("[data-door-left]"),
          { rotateY: -102, duration: 0.5, ease: "power2.inOut" },
          0.26
        )
        .to(
          q("[data-door-right]"),
          { rotateY: 102, duration: 0.5, ease: "power2.inOut" },
          0.26
        )
        .fromTo(
          q("[data-door-glow]"),
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.38, ease: "power1.out" },
          0.28
        )
        // the seam served its purpose — let it dissolve into the light
        .to(q("[data-door-seam]"), { opacity: 0, duration: 0.12 }, 0.5)
        .fromTo(
          q("[data-door-payoff]"),
          { autoAlpha: 0, y: 90 },
          { autoAlpha: 1, y: 0, duration: 0.32, ease: "power2.out" },
          0.44
        )
        // brief hold so the payoff breathes before the pin releases
        .to({}, { duration: 0.18 });
    },
    { scope: root }
  );

  if (reduced) {
    // Static, motion-free version of the same story.
    return (
      <section className="bg-night" aria-label="Why being found matters">
        <div className="container-site space-y-6 py-24 text-center">
          <p className="eyebrow !text-brand-softer">The hard truth</p>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Most businesses are invisible online.
          </h2>
          <p className="mx-auto max-w-xl text-lg text-slate-400">
            When you don&apos;t show up on Google, customers can&apos;t
            choose you — no matter how good you are.
          </p>
        </div>
        <div className="bg-canvas">
          <div className="container-site space-y-6 py-24 text-center">
            <h2 className="font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
              Yours won&apos;t be.
            </h2>
            <p className="mx-auto max-w-xl text-lg text-muted">
              Fast, modern, SEO-ready — built to put you in front of the
              people already searching for what you do.
            </p>
            <Link href="/contact/" className="btn-primary px-7 py-3.5 text-base">
              Get a Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={root} aria-label="Why being found matters">
      <div className="relative h-[100svh] overflow-hidden bg-night">
        {/* reveal layer — behind the doors */}
        <div className="absolute inset-0 z-0 bg-canvas">
          <div
            data-door-glow
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(42rem_28rem_at_50%_45%,#DBEAFE,transparent_70%)]"
          />
          <div
            data-door-payoff
            className="relative flex h-full flex-col items-center justify-center gap-6 px-6 text-center"
          >
            <h2 className="font-display text-5xl font-bold tracking-tight text-ink sm:text-7xl">
              Yours won&apos;t be.
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Fast, modern, SEO-ready — built to put you in front of the
              people already searching for what you do.
            </p>
            <Link href="/contact/" className="btn-primary px-7 py-3.5 text-base">
              Get a Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* light seam between the doors */}
        <div
          data-door-seam
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 z-10 w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-brand-softer to-transparent opacity-0 blur-[1px]"
        />

        {/* the doors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 [perspective:1600px]"
        >
          <div
            data-door-left
            className="absolute inset-y-0 left-0 w-1/2 origin-left overflow-hidden border-r border-white/10 bg-gradient-to-br from-[#0A1B3D] via-night to-night shadow-[inset_-40px_0_80px_rgba(0,0,0,0.45)] [backface-visibility:hidden] [will-change:transform]"
          >
            <GhostWord shift={false} />
          </div>
          <div
            data-door-right
            className="absolute inset-y-0 right-0 w-1/2 origin-right overflow-hidden border-l border-white/10 bg-gradient-to-bl from-[#0A1B3D] via-night to-night shadow-[inset_40px_0_80px_rgba(0,0,0,0.45)] [backface-visibility:hidden] [will-change:transform]"
          >
            <GhostWord shift />
          </div>
        </div>

        {/* the phrase, floating above the closed doors */}
        <div
          data-door-phrase
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-6 px-6 text-center"
        >
          <p className="eyebrow !text-brand-softer">The hard truth</p>
          <h2 className="max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Most businesses are{" "}
            <span className="text-brand-softer">invisible</span> online.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-slate-400">
            When you don&apos;t show up on Google, customers can&apos;t
            choose you — no matter how good you are.
          </p>
          <p
            data-door-hint
            className="mt-6 flex flex-col items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            Keep scrolling
            <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </p>
        </div>
      </div>
    </section>
  );
}
