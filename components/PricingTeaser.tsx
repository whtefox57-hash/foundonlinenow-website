import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const tiers = [
  { name: "Starter", price: "from $300" },
  { name: "Professional", price: "from $900" },
  { name: "Premium / Custom", price: "by quote" },
];

export default function PricingTeaser() {
  return (
    <section className="container-site py-16 sm:py-20">
      <Reveal>
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-soft sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow">Pricing</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Simple, honest pricing — starting at $300
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-muted">
                Three straightforward tiers, no hidden fees, no required
                subscriptions. Every quote is free and comes with a real
                recommendation — not a hard sell.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact/" className="btn-primary">
                  Get a Free Quote
                </Link>
                <Link href="/services/" className="btn-secondary">
                  See Pricing
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <ul className="space-y-3">
              {tiers.map((tier) => (
                <li
                  key={tier.name}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-canvas px-5 py-4"
                >
                  <span className="font-semibold text-ink">{tier.name}</span>
                  <span className="text-sm font-medium text-brand-deep">
                    {tier.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
