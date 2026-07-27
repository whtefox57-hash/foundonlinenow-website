import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import SplitReveal from "@/components/motion/SplitReveal";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Tell us a bit about your business and we'll send a free website quote — no obligation, no pressure, usually within a day.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Get a Free Website Quote — FoundOnlineNow",
    description:
      "No obligation, no pressure — just a free quote, usually within a day.",
    url: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      {/* calm blue gradient wash */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55rem_32rem_at_50%_-15%,#DBEAFE99,transparent),radial-gradient(40rem_26rem_at_100%_70%,#BFDBFE4D,transparent)]"
        aria-hidden="true"
      />

      <div className="container-site grid items-start gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20">
        <Reveal className="max-w-xl lg:pt-8">
          <p className="eyebrow">Free quote</p>
          <SplitReveal
            as="h1"
            className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-[3.4rem]"
          >
            Let&apos;s get your business found.
          </SplitReveal>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Tell us a bit about your business and we&apos;ll send a free quote
            — with a real plan for getting you found online.
          </p>
          <p className="mt-4 font-medium text-ink">
            No obligation, no pressure — just a free quote, usually within a
            day.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/80 px-5 py-4 shadow-soft transition-colors hover:border-brand-softer"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft">
                <Mail className="h-5 w-5 text-brand" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-muted">
                  Prefer email? Write to us any time
                </span>
                <span className="font-semibold text-ink">{site.email}</span>
              </span>
            </a>
            {site.phone && (
              <a
                href={site.phoneHref}
                className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/80 px-5 py-4 shadow-soft transition-colors hover:border-brand-softer"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft">
                  <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted">
                    Rather talk it through? Call or text
                  </span>
                  <span className="font-semibold text-ink">{site.phone}</span>
                </span>
              </a>
            )}
            <p className="flex items-center gap-2 px-1 text-sm text-muted">
              <MessageCircle className="h-4 w-4 text-brand" aria-hidden="true" />
              Not sure what you need? Send the form anyway — we&apos;ll point
              you in the right direction, even if it&apos;s not us.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <QuoteForm id="contact-quote-form" />
        </Reveal>
      </div>
    </section>
  );
}
