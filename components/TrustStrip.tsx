import { Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import { trustedLogos } from "@/lib/content";

/**
 * HIDDEN UNTIL READY: "Trusted by" logo strip + rating badge. Rendered
 * only when flags.showTrustStrip is true (lib/site.ts). Populate
 * lib/content.ts with real client logos, and update the rating badge
 * with your real review score/source before enabling.
 */
export default function TrustStrip() {
  return (
    <section className="container-site py-10" aria-label="Trusted by">
      <Reveal>
        <div className="flex flex-col items-center gap-8 rounded-3xl border border-slate-200/80 bg-white px-8 py-8 shadow-soft sm:flex-row sm:justify-between">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">
            Trusted by businesses nationwide
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-8">
            {trustedLogos.map((client, i) => (
              <li key={`${client.name}-${i}`}>
                {client.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="h-7 w-auto opacity-70 grayscale"
                    loading="lazy"
                  />
                ) : (
                  <span
                    className="inline-block rounded-md border border-dashed border-brand-softer px-4 py-1.5 text-xs font-semibold text-muted"
                    aria-label={`Placeholder for ${client.name} logo`}
                  >
                    REPLACE: logo
                  </span>
                )}
              </li>
            ))}
          </ul>
          {/* REPLACE: real rating + source before enabling this section */}
          <p className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-800">
            <span className="flex gap-0.5 text-emerald-600" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            Rated 5.0 by our clients
          </p>
        </div>
      </Reveal>
    </section>
  );
}
