"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  SplitText,
  prefersReducedMotion,
} from "@/components/motion/gsapSetup";

/**
 * Masked line-by-line headline reveal (GSAP SplitText). Lines rise out of
 * an overflow mask when the element scrolls into view. SplitText 3.13+
 * handles screen-reader accessibility itself (aria-label on the element,
 * split spans hidden), and `autoSplit` re-splits after font load/resize.
 * Reduced-motion users just see the text.
 */
export default function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;

      const split = SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        linesClass: "split-line",
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 115,
            duration: 0.9,
            stagger: 0.09,
            delay,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 86%",
              once: true,
            },
          }),
      });

      return () => split.revert();
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
