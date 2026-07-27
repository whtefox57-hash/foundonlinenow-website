/**
 * Central GSAP setup — import gsap/plugins from here so registration
 * happens exactly once. SplitText + ScrollTrigger are free as of GSAP 3.13
 * (Webflow made the whole plugin suite public).
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, SplitText };
