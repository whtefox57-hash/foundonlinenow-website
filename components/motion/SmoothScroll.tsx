"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/components/motion/gsapSetup";

/**
 * Lenis smooth scrolling, synced to GSAP ScrollTrigger — the standard
 * award-site stack. Native touch scrolling is kept (Lenis default), and
 * the whole layer is skipped for prefers-reduced-motion users.
 */
export default function SmoothScroll({ children }: { children?: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Route same-page anchor clicks (e.g. /#how-it-works) through Lenis
    // so they glide instead of jumping, offset for the sticky nav.
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest?.(
        'a[href^="#"], a[href^="/#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.hash;
      if (!hash) return;
      const target = document.querySelector(hash);
      if (!target) return; // different page — let Next handle it
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -72 });
      history.pushState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
