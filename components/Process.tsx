import { Code2, MessageSquareText, PenTool, Rocket } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const steps = [
  {
    Icon: MessageSquareText,
    title: "Free Quote",
    body: "Tell us what you need. We reply with a plan and a price — usually within a day.",
  },
  {
    Icon: PenTool,
    title: "Design",
    body: "We design a clean, modern look built around your business and your customers.",
  },
  {
    Icon: Code2,
    title: "Build",
    body: "We build it fast, mobile-first, and structured to rank on Google.",
  },
  {
    Icon: Rocket,
    title: "Launch",
    body: "Your site goes live — and it's yours, outright.",
  },
];

export default function Process() {
  return (
    <section id="how-it-works" className="container-site scroll-mt-24 py-16 sm:py-24">
      <SectionHeading
        eyebrow="How it works"
        title="From first hello to live site"
        lede="A calm, simple process — most projects go from quote to launch in days."
      />
      <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* connecting line (desktop) */}
        <div
          className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-brand-softer via-brand-soft to-brand-softer lg:block"
          aria-hidden="true"
        />
        {steps.map(({ Icon, title, body }, i) => (
          <li key={title} className="relative">
            <Reveal delay={i * 0.08} className="flex flex-col items-center text-center">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-softer bg-white shadow-soft">
                <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 max-w-[28ch] leading-relaxed text-muted">
                {body}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
