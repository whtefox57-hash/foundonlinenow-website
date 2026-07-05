import type { MetadataRoute } from "next";
import { flags, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0 },
    { path: "services/", priority: 0.9 },
    { path: "about/", priority: 0.7 },
    { path: "contact/", priority: 0.9 },
    // Work page joins the sitemap once it's published.
    ...(flags.showWork ? [{ path: "work/", priority: 0.8 }] : []),
  ];

  return routes.map(({ path, priority }) => ({
    url: `${site.url}/${path}`,
    changeFrequency: "monthly" as const,
    priority,
  }));
}
