import { Check, Mail, Phone } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

const reassurances = [
  "Free quote, usually within a day",
  "You own the site outright",
  "No monthly subscriptions required",
];

export default function CtaBlock({ id = "cta" }: { id?: string }) {
  return (
    <section id={id} className="container-site scroll-mt-24 py-16 sm:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand-deep to-[#3B4FD8] p-8 shadow-lifted sm:p-12 lg:p-16">
          {/* soft light blooms */}
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-brand-whisper/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="text-white">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to get found online?
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-blue-100">
                Tell us a bit about your business and we&apos;ll send you a
                free quote — with a real plan, not a sales pitch.
              </p>
              <ul className="mt-8 space-y-3">
                {reassurances.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-blue-50">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9 space-y-2 text-sm text-blue-100">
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
            </div>

            <QuoteForm id="cta-quote-form" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
