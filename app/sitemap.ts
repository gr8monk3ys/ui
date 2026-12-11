import type { MetadataRoute } from "next";

import { CATEGORIES } from "@/components/gallery/catalog";
import { SITE_URL } from "@/components/gallery/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/components", "/patterns", ...CATEGORIES.map((c) => `/components/${c.slug}`)].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
