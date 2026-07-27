"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/components/motion/gsapSetup";

/** Hairline scroll-progress indicator under the sticky nav. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return;
    gsap.to(ref.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.4 },
    });
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brand via-brand to-brand-whisper"
    />
  );
}
