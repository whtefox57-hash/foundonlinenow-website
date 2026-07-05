import {
  BadgeCheck,
  Globe,
  Mic,
  Navigation,
  Phone,
  Search,
  Star,
} from "lucide-react";

/**
 * A phone showing a "landscaper near me" Google search — the visual proof
 * for the SEO explainer. Pure HTML/CSS recreation of the provided asset so
 * it stays crisp at every size with zero image weight.
 */

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="inline-flex gap-px text-amber-400" aria-hidden="true">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className="h-2.5 w-2.5"
          fill={i < count ? "currentColor" : "none"}
          strokeWidth={i < count ? 0 : 1.5}
        />
      ))}
    </span>
  );
}

function Result({
  name,
  rating,
  reviews,
  years,
  closes,
  highlighted = false,
}: {
  name: string;
  rating: string;
  reviews: string;
  years: string;
  closes: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-3 ${
        highlighted
          ? "border-2 border-brand bg-brand-soft/30 shadow-soft"
          : "border border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start gap-2.5">
        {/* thumbnail */}
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-800">
          <div className="mt-5 h-6 w-full bg-emerald-900/40" />
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-[11px] font-bold leading-tight text-ink">
            <span className="truncate">{name}</span>
            {highlighted && (
              <BadgeCheck
                className="h-3 w-3 shrink-0 fill-brand text-white"
                aria-hidden="true"
              />
            )}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-[9px] text-muted">
            {rating} <Stars /> ({reviews})
          </p>
          <p className="text-[9px] text-muted">
            Landscaper · {years} in business
          </p>
          <p className="text-[9px] text-muted">
            <span className="font-medium text-emerald-700">Open</span> · Closes{" "}
            {closes}
          </p>
        </div>
      </div>
      {highlighted && (
        <div className="mt-2.5 flex justify-around border-t border-brand-softer/60 pt-2.5">
          {[
            { Icon: Phone, label: "Call" },
            { Icon: Globe, label: "Website" },
            { Icon: Navigation, label: "Directions" },
          ].map(({ Icon, label }) => (
            <span key={label} className="flex flex-col items-center gap-1">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white ring-1 ring-slate-200">
                <Icon className="h-3 w-3 text-brand" />
              </span>
              <span className="text-[8px] font-medium text-brand">{label}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function GooglePhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[300px]" aria-hidden="true">
      <div className="absolute -inset-8 -z-10 rounded-full bg-brand-soft/60 blur-3xl" />

      <div className="overflow-hidden rounded-[2.4rem] border-[7px] border-slate-900 bg-white shadow-lifted">
        {/* status bar */}
        <div className="flex items-center justify-between px-5 pb-1 pt-3">
          <span className="text-[10px] font-semibold text-ink">9:41</span>
          <span className="h-4 w-16 rounded-full bg-slate-900" />
          <span className="flex gap-0.5">
            <span className="h-2 w-2 rounded-[2px] bg-slate-800" />
            <span className="h-2 w-2 rounded-[2px] bg-slate-800" />
            <span className="h-2 w-3 rounded-[2px] bg-slate-800" />
          </span>
        </div>

        {/* google logo */}
        <p className="pt-2 text-center text-2xl font-semibold tracking-tight">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </p>

        {/* search bar */}
        <div className="px-4 pt-3">
          <div className="flex items-center gap-2 rounded-full px-3.5 py-2.5 shadow-soft ring-1 ring-slate-200">
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <span className="flex-1 text-[11px] font-medium text-ink">
              landscaper near me
            </span>
            <Mic className="h-3.5 w-3.5 text-brand" />
          </div>
        </div>

        {/* tabs */}
        <div className="mt-3 flex gap-4 border-b border-slate-100 px-5 text-[9px] text-muted">
          <span className="border-b-2 border-brand pb-1.5 font-semibold text-ink">
            All
          </span>
          <span className="pb-1.5">Maps</span>
          <span className="pb-1.5">Images</span>
          <span className="pb-1.5">News</span>
        </div>

        {/* results */}
        <div className="space-y-2.5 px-4 py-3.5">
          <p className="text-[9px] text-muted">
            Results for <span className="font-semibold text-ink">Denver, CO</span>
          </p>
          <Result
            name="Summit Landscape"
            rating="5.0"
            reviews="128"
            years="7+ years"
            closes="6 PM"
            highlighted
          />
          <Result
            name="GreenScape Designs"
            rating="4.6"
            reviews="93"
            years="5+ years"
            closes="5 PM"
          />
          <Result
            name="Denver Landscape Co."
            rating="4.4"
            reviews="75"
            years="10+ years"
            closes="6 PM"
          />
        </div>
      </div>
    </div>
  );
}
