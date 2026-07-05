/**
 * FoundOnlineNow logo: location pin with a magnifying glass (vector
 * recreation of the provided logo asset — crisp at every size).
 * The favicon (app/icon.svg) uses the same symbol; keep them in sync.
 */

export function LogoSymbol({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* map pin */}
      <path
        d="M24 2.5C14.9 2.5 7.5 9.9 7.5 19c0 11.3 14.7 25 15.3 25.6a1.8 1.8 0 0 0 2.4 0C25.8 44 40.5 30.3 40.5 19c0-9.1-7.4-16.5-16.5-16.5z"
        fill="#2563EB"
      />
      {/* magnifying-glass handle: white gap underlay, then blue capsule */}
      <line
        x1="29.2"
        y1="24.2"
        x2="37"
        y2="32"
        stroke="#ffffff"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <line
        x1="29.2"
        y1="24.2"
        x2="37"
        y2="32"
        stroke="#2563EB"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* lens ring (interior stays pin-blue) */}
      <circle
        cx="23.5"
        cy="18.5"
        r="8"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
      />
    </svg>
  );
}

export default function Logo({
  symbolClassName = "h-8 w-8",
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
