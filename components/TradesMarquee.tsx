import { LogoSymbol } from "@/components/Logo";

/**
 * Slim marquee of the trades we build for — texture between the hero and
 * the door chapter. CSS-only animation (paused automatically for
 * prefers-reduced-motion by the global reset).
 */

const trades = [
  "Landscapers",
  "Restaurants",
  "Contractors",
  "Dentists",
  "Salons",
  "HVAC",
  "Repair Shops",
  "Cafés",
  "Plumbers",
  "Boutiques",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {trades.map((trade) => (
        <li key={trade} className="flex items-center">
          <span className="px-6 font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted sm:px-8">
            {trade}
          </span>
          <LogoSymbol className="h-3.5 w-3.5 opacity-40" />
        </li>
      ))}
    </ul>
  );
}

export default function TradesMarquee() {
  return (
    <div
      className="overflow-hidden border-y border-slate-200/70 bg-white py-4"
      aria-label="Businesses we build websites for"
    >
      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
