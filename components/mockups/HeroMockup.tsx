import { CalendarCheck2, Star } from "lucide-react";

/**
 * The primary hero visual: a browser mockup of a restaurant site we built
 * ("Laurel & Oak Kitchen") with floating Google-review and reservation
 * cards — recreated in pure HTML/CSS so it stays razor-sharp and adds zero
 * image weight to the page.
 *
 * REPLACE (optional): to use the raster hero-mockup asset instead, drop it
 * at public/images/hero-laurel-oak.png and swap this component's JSX for
 * <img src="/images/hero-laurel-oak.png" alt="" />.
 */

function GoogleG({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function Stars({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-amber-400" aria-hidden="true">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={className} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

export default function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl" aria-hidden="true">
      {/* soft blue glow behind the mockup */}
      <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-soft/90 via-white to-brand-softer/50 blur-2xl" />

      {/* browser window */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lifted">
        {/* browser chrome */}
        <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="mx-auto w-1/2 truncate rounded-full bg-white px-3 py-1 text-center text-[10px] text-slate-400 ring-1 ring-slate-200">
            laureloakkitchen.com
          </div>
          <div className="w-10" />
        </div>

        {/* restaurant page */}
        <div className="relative overflow-hidden bg-[#1B1714] px-5 pt-4 sm:px-7">
          {/* warm candlelight glows */}
          <div className="pointer-events-none absolute -right-10 top-8 h-44 w-44 rounded-full bg-[#C8A24E]/15 blur-2xl" />
          <div className="pointer-events-none absolute -left-12 bottom-10 h-36 w-36 rounded-full bg-[#8a5a32]/20 blur-2xl" />

          {/* mini nav */}
          <div className="relative flex items-center justify-between gap-3">
            <div className="text-center">
              <p className="font-serif text-[13px] tracking-[0.18em] text-[#E9D6A6]">
                LAUREL &amp; OAK
              </p>
              <p className="text-[7px] tracking-[0.45em] text-[#B9A97E]">
                — KITCHEN —
              </p>
            </div>
            <div className="hidden gap-3 text-[8px] tracking-wider text-stone-400 sm:flex">
              <span className="border-b border-[#C8A24E] pb-0.5 text-stone-200">
                HOME
              </span>
              <span>MENU</span>
              <span>RESERVATIONS</span>
              <span>ABOUT</span>
            </div>
            <span className="rounded-sm bg-[#C8A24E] px-2 py-1 text-[7px] font-bold tracking-widest text-stone-900">
              RESERVE A TABLE
            </span>
          </div>

          {/* headline + plate */}
          <div className="relative grid grid-cols-[1.25fr_1fr] items-center gap-4 pb-7 pt-7">
            <div>
              <p className="font-serif text-xl leading-snug text-stone-100 sm:text-[26px]">
                Seasonal ingredients. Thoughtful cooking. Warm hospitality.
              </p>
              <div className="mt-3 h-px w-12 bg-[#C8A24E]" />
              <p className="mt-3 hidden max-w-[24ch] text-[9px] leading-relaxed text-stone-400 sm:block">
                A neighborhood restaurant celebrating elevated comfort food and
                genuine hospitality.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="rounded-sm bg-[#C8A24E] px-2.5 py-1.5 text-[7px] font-bold tracking-[0.15em] text-stone-900">
                  VIEW OUR MENU
                </span>
                <span className="hidden border-b border-stone-500 pb-0.5 text-[7px] tracking-[0.15em] text-stone-300 sm:inline">
                  RESERVE A TABLE
                </span>
              </div>
            </div>

            {/* plated dish */}
            <div className="relative mx-auto aspect-square w-full max-w-[150px]">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-stone-100 to-stone-300 shadow-[0_16px_36px_rgba(0,0,0,0.5)]" />
              <div className="absolute inset-[10%] rounded-full bg-gradient-to-br from-white to-stone-200" />
              <div className="absolute inset-[26%] rounded-full bg-gradient-to-br from-[#a06a3a] via-[#c58a4d] to-[#5f3d22]" />
              <div className="absolute left-[30%] top-[28%] h-[18%] w-[26%] rounded-full bg-[#5b7c3a]/80 blur-[1.5px]" />
              <div className="absolute bottom-[30%] right-[28%] h-[14%] w-[22%] rounded-full bg-[#d9822b]/70 blur-[1.5px]" />
            </div>
          </div>
        </div>

        {/* info strip */}
        <div className="grid grid-cols-3 gap-3 bg-[#F6F1E7] px-5 py-3.5 text-[7px] leading-relaxed text-stone-600 sm:px-7">
          <div>
            <p className="text-[7.5px] font-bold tracking-[0.2em] text-stone-800">
              HOURS
            </p>
            <p className="mt-1">
              Mon–Thu 4–10pm
              <br />
              Fri–Sat 4–11pm
            </p>
          </div>
          <div>
            <p className="text-[7.5px] font-bold tracking-[0.2em] text-stone-800">
              LOCATION
            </p>
            <p className="mt-1">
              1234 Oakwood Ave
              <br />
              Portland, OR
            </p>
          </div>
          <div>
            <p className="text-[7.5px] font-bold tracking-[0.2em] text-stone-800">
              PHONE
            </p>
            <p className="mt-1">(503) 555-0198</p>
          </div>
        </div>
      </div>

      {/* floating card: reservation confirmed */}
      <div className="absolute -right-2 top-14 w-44 animate-float rounded-2xl border border-slate-100 bg-white p-3.5 shadow-lifted sm:-right-8">
        <div className="flex items-start gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600">
            <CalendarCheck2 className="h-4 w-4 text-white" />
          </span>
          <div>
            <p className="text-[11px] font-bold leading-tight text-ink">
              Reservation Confirmed
            </p>
            <p className="mt-0.5 text-[9px] leading-snug text-muted">
              Table for 2 · Tonight, 7:00 PM
            </p>
            <p className="mt-1 text-[9px] font-medium text-brand">
              View Details
            </p>
          </div>
        </div>
      </div>

      {/* floating card: Google rating */}
      <div className="absolute -left-2 bottom-10 w-48 animate-float-delayed rounded-2xl border border-slate-100 bg-white p-4 shadow-lifted sm:-left-8">
        <div className="flex items-center gap-3">
          <GoogleG className="h-9 w-9" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold leading-none text-ink">
                4.8
              </span>
              <Stars />
            </div>
            <p className="mt-1 text-[9px] text-muted">Based on 489 reviews</p>
            <p className="mt-0.5 text-[9px] font-medium text-brand">
              View on Google
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
