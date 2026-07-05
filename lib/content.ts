/**
 * Content data for hidden-until-ready sections (Work grid, Testimonials,
 * Trust strip). Replace the placeholder entries with real client content,
 * then flip the matching flag in lib/site.ts.
 */

export type Project = {
  /** Business name shown on the card */
  name: string;
  /** One result metric, e.g. "2× more calls in a month" */
  metric: string;
  /** Short label of what kind of business it is */
  kind: string;
  /**
   * Path to a screenshot in /public/images, e.g. "/images/work/client-1.png".
   * Leave null to render a clearly-labeled placeholder slot.
   */
  screenshot: string | null;
  /** Live site URL (optional) */
  href?: string;
};

/* REPLACE: real client projects. These are placeholder slots. */
export const projects: Project[] = [
  {
    name: "Client Business Name",
    kind: "Landscaping company",
    metric: "2× more calls in a month",
    screenshot: null /* REPLACE: client screenshot */,
  },
  {
    name: "Client Business Name",
    kind: "Neighborhood restaurant",
    metric: "Fully booked weekends",
    screenshot: null /* REPLACE: client screenshot */,
  },
  {
    name: "Client Business Name",
    kind: "Home services contractor",
    metric: "Page 1 on Google in 60 days",
    screenshot: null /* REPLACE: client screenshot */,
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  business: string;
  /** Path to a headshot in /public/images, or null for a placeholder slot. */
  photo: string | null;
};

/* REPLACE: real testimonials. These are placeholder slots. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Placeholder quote — swap in a real customer's words about the site and the results it brought them.",
    name: "Customer Name",
    business: "Business Name",
    photo: null /* REPLACE: customer photo */,
  },
  {
    quote:
      "Placeholder quote — swap in a real customer's words about the site and the results it brought them.",
    name: "Customer Name",
    business: "Business Name",
    photo: null /* REPLACE: customer photo */,
  },
];

/* REPLACE: real client logos for the "Trusted by" strip. */
export const trustedLogos: { name: string; logo: string | null }[] = [
  { name: "Client One", logo: null /* REPLACE: client logo */ },
  { name: "Client Two", logo: null /* REPLACE: client logo */ },
  { name: "Client Three", logo: null /* REPLACE: client logo */ },
  { name: "Client Four", logo: null /* REPLACE: client logo */ },
];
