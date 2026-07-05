import { Quote } from "lucide-react";
import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { testimonials } from "@/lib/content";

/**
 * HIDDEN UNTIL READY: testimonials. Rendered only when
 * flags.showTestimonials is true (lib/site.ts). Populate lib/content.ts
 * with real quotes + photos first.
 */
export default function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-24" aria-label="Testimonials">
      <div className="container-site">
        <SectionHeading
          eyebrow="Kind words"
          title="What owners say after launch"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} delay={i * 0.08}>
              <figure className="card h-full">
                <Quote className="h-7 w-7 text-brand-softer" aria-hidden="true" />
                <blockquote className="mt-4 leading-relaxed text-ink">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <PlaceholderImage
                    label="REPLACE"
                    alt={`Photo of ${t.name}`}
                    src={t.photo}
                    className="h-11 w-11 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-bold text-ink">{t.name}</p>
                    <p className="text-sm text-muted">{t.business}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
