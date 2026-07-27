"use client";

import { useRef } from "react";
import { Code2, MessageSquareText, PenTool, Rocket } from "lucide-react";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/SectionHeading";
import { gsap } from "@/components/motion/gsapSetup";

const steps = [
  {
    Icon: MessageSquareText,
    number: "01",
    title: "Free Quote",
    body: "Tell us what you need. We reply with a plan and a price — usually within a day.",
  },
  {
    Icon: PenTool,
    number: "02",
    title: "Design",
    body: "We design a clean, modern look built around your business and your customers.",
  },
  {
    Icon: Code2,
    number: "03",
    title: "Build",
    body: "We build it fast, mobile-first, and structured to rank on Google.",
  },
  {
    Icon: Rocket,
    number: "04",
    title: "Launch",
    body: "Your site goes live — and it's yours, outright.",
  },
];

/**
 * "How it works" — on desktop the section pins and the four steps travel
 * horizontally, scrubbed to scroll (the classic award-site move, with the
 * numbering earning its keep: this really is a sequence). On mobile and
 * for reduced-motion users it's a calm vertical list.
 */
export default function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = trackRef.current;
          const section = sectionRef.current;
          if (!track || !section) return;
          const amount = () => track.scrollWidth - window.innerWidth;

          gsap.to(track, {
            x: () => -amount(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => "+=" + amount(),
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="scroll-mt-24 overflow-hidden bg-white"
    >
      <div className="py-16 sm:py-20 md:flex md:h-screen md:flex-col md:justify-center md:py-0">
        <div className="container-site">
          <SectionHeading
            eyebrow="How it works"
            title="From first hello to live site"
            lede="A calm, simple process — most projects go from quote to launch in days."
          />
        </div>

        <div
          ref={trackRef}
          className="mt-12 grid gap-6 px-5 sm:grid-cols-2 sm:px-8 md:mt-16 md:flex md:w-max md:flex-nowrap md:gap-8 md:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] md:pr-[42vw]"
        >
          {steps.map(({ Icon, number, title, body }) => (
            <article
              key={number}
              className="relative shrink-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-canvas p-8 shadow-soft md:w-[400px] md:p-10"
            >
              <span
                className="pointer-events-none absolute -right-3 -top-7 font-display text-[7rem] font-bold leading-none text-brand-soft/70"
                aria-hidden="true"
              >
                {number}
              </span>
              <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-softer bg-white shadow-soft">
                <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
              </span>
              <h3 className="relative mt-6 font-display text-2xl font-bold text-ink">
                <span className="mr-2 text-sm font-semibold text-brand">
                  {number}
                </span>
                {title}
              </h3>
              <p className="relative mt-3 max-w-[30ch] leading-relaxed text-muted">
                {body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
