/**
 * Temporary placeholder logo per brief: "FoundOnlineNow" wordmark with
 * "Found" bold in brand blue + a location-pin-as-upward-arrow symbol.
 * REPLACE: when the real logo file arrives, swap the SVG in LogoSymbol and
 * (if it's a full lockup image) the wordmark below. The favicon lives in
 * app/icon.svg — keep it in sync with LogoSymbol.
 */

export function LogoSymbol({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M16 2.5c-6.1 0-11 4.9-11 11 0 7.6 9.6 15.4 10 15.7.6.5 1.4.5 2 0 .4-.3 10-8.1 10-15.7 0-6.1-4.9-11-11-11z"
        fill="#2563EB"
      />
      <path
        d="M16 6.8l5.4 5.9h-3.1v6.5h-4.6v-6.5h-3.1L16 6.8z"
        fill="#ffffff"
      />
    </svg>
  );
}

export default function Logo({
  symbolClassName = "h-7 w-7",
  textClassName = "text-lg",
}: {
  symbolClassName?: string;
  textClassName?: string;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoSymbol className={symbolClassName} />
      <span className={`font-semibold tracking-tight text-ink ${textClassName}`}>
        <span className="font-extrabold text-brand">Found</span>
        OnlineNow
      </span>
    </span>
  );
}
