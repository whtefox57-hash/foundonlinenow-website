import { TrendingUp } from "lucide-react";
import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/content";

/**
 * HIDDEN UNTIL READY: success-stories grid. Rendered only when
 * flags.showWork is true (lib/site.ts). Populate lib/content.ts with real
 * projects + screenshots first.
 */
export default function WorkGrid({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className="container-site py-16 sm:py-24" aria-label="Our work">
      {!standalone && (
        <SectionHeading
          eyebrow="Our work"
          title="Real businesses, real results"
          lede="A few of the sites we've built — and what happened after they went live."
        />
      )}
      <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${standalone ? "" : "mt-12"}`}>
        {projects.map((project, i) => (
          <Reveal key={`${project.name}-${i}`} delay={i * 0.08}>
            <article className="card h-full p-0">
              <PlaceholderImage
                label="REPLACE: client screenshot"
                alt={`Screenshot of the website we built for ${project.name}`}
                src={project.screenshot}
                className="aspect-[4/3] w-full rounded-t-3xl border-0 border-b border-dashed"
              />
              <div className="p-7">
                <p className="text-sm text-muted">{project.kind}</p>
                <h3 className="mt-1 text-lg font-bold text-ink">
                  {project.name}
                </h3>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-sm font-semibold text-brand-deep">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                  {project.metric}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
