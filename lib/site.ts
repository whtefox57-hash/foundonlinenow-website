/**
 * Central site configuration.
 * Edit copy, contact details, and feature flags here — most of the site
 * reads from this file, so this is the first place to make changes.
 */

export const site = {
  name: "FoundOnlineNow",
  tagline: "Get Your Business Found Online.",
  description:
    "We build fast, modern, SEO-ready websites that turn searches into customers — usually live in days. Affordable small business websites you own outright, with no monthly subscriptions.",
  /* REPLACE: set this to your real production domain before launch. */
  url: "https://foundonlinenow.com",
  email: "foundonlinenow@protonmail.com",
  phone: "(469) 403-7520",
  phoneHref: "tel:+14694037520",
  social: {
    /* REPLACE: real social profile URLs (set to "" to hide an icon) */
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
  },
};

/**
 * Feature flags for sections that are built but hidden until real
 * content exists. Flip to `true` and rebuild to publish them.
 */
export const flags = {
  /** Work/Portfolio page + nav link + home-page WorkGrid section */
  showWork: false,
  /** Testimonials section on the home page */
  showTestimonials: false,
  /** "Trusted by" logo strip + rating badge on the home page */
  showTrustStrip: false,
};
