import Reveal from "@/components/Reveal";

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
    <Reveal
      className={`max-w-2xl ${centered ? "mx-auto text-center" : ""} space-y-4`}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {lede && <p className="text-lg leading-relaxed text-muted">{lede}</p>}
    </Reveal>
  );
}
