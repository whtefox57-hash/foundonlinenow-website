import { Check, Mail, Phone } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { site } from "@/lib/site";

const reassurances = [
  "Free quote, usually within a day",
  "You own the site outright",
  "No monthly subscriptions required",
];

/**
 * The finale: a full-bleed night panel that bookends the door chapter.
 * Same deep navy, same blue light — this time with the form.
 */
export default function CtaBlock({ id = "cta" }: { id?: string }) {
  return (
    <section
      id={id}
      className="relative scroll-mt-24 overflow-hidden bg-night py-20 sm:py-28"
    >
      {/* blue light spilling in — the door stayed open */}
      <div
        className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-brand/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -right-24 h-[34rem] w-[34rem] rounded-full bg-brand-whisper/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-softer/40 to-transparent"
        aria-hidden="true"
      />

      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="text-white">
          <SplitReveal
            as="h2"
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Ready to get found online?
          </SplitReveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-300">
              Tell us a bit about your business and we&apos;ll send you a
              free quote — with a real plan, not a sales pitch.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 space-y-3">
              {reassurances.map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-200">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/30">
                    <Check className="h-3.5 w-3.5 text-brand-softer" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9 space-y-2 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <a
                  href={`mailto:${site.email}`}
                  className="rounded font-semibold text-white underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
              </p>
              {site.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Prefer to talk?{" "}
                    <a
                      href={site.phoneHref}
                      className="rounded font-semibold text-white underline-offset-4 hover:underline"
                    >
                      Call or text {site.phone}
                    </a>
                  </span>
                </p>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <QuoteForm id="cta-quote-form" />
        </Reveal>
      </div>
    </section>
  );
}
