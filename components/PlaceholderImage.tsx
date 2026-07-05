import { ImageIcon } from "lucide-react";

/**
 * A clearly-labeled slot for imagery that will be swapped in later
 * (client screenshots, headshot, trade photos). Pass `src` once the real
 * image exists in /public and the placeholder styling disappears.
 */
export default function PlaceholderImage({
  label,
  alt,
  src,
  className = "",
}: {
  /** Visible "REPLACE: …" note shown while no src is set */
  label: string;
  /** Alt text used once a real image is provided (and as the slot's aria-label) */
  alt: string;
  src?: string | null;
  className?: string;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder: ${alt}`}
      className={`flex items-center justify-center overflow-hidden border border-dashed border-brand-softer bg-gradient-to-br from-brand-soft/50 via-white to-brand-soft/30 ${className}`}
    >
      <div className="flex flex-col items-center gap-2 p-4 text-center">
        <ImageIcon className="h-6 w-6 text-brand" aria-hidden="true" />
        <span className="text-xs font-medium text-muted">{label}</span>
      </div>
    </div>
  );
}
