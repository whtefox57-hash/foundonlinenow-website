import { KeyRound, Rocket, Search, Zap } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const values = [
  {
    Icon: Zap,
    title: "Modern & Fast",
    body: "Sites that load instantly and look great on every screen.",
  },
  {
    Icon: Search,
    title: "Built for Google",
    body: "Structured to rank for the terms your customers search.",
  },
  {
    Icon: KeyRound,
    title: "You Own It Outright",
    body: "No subscriptions, no lock-in. The site is yours.",
  },
  {
    Icon: Rocket,
    title: "Live in Days",
    body: "Most sites go live in days, not weeks or months.",
  },
];

export default function ValueCards() {
  return (
    <section className="container-site py-16 sm:py-24">
      <SectionHeading
        eyebrow="Why FoundOnlineNow"
        title="A website that works as hard as you do"
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ Icon, title, body }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <div className="card h-full">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft">
                <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
