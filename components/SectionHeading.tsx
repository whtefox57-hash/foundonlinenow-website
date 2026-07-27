import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";

export default function SectionHeading({
  eyebrow,
  title,
  lede,
  centered = true,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`max-w-2xl ${centered ? "mx-auto text-center" : ""} space-y-4`}
    >
      {eyebrow && (
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
      )}
      <SplitReveal
        as="h2"
        className="font-display text-3xl font-bold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.1]"
      >
        {title}
      </SplitReveal>
      {lede && (
        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-muted">{lede}</p>
        </Reveal>
      )}
    </div>
  );
}
