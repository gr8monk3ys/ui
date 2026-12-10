import type { Metadata } from "next";

import { CATALOG_TOTAL, CATEGORIES } from "./catalog";

/** The one public host. Canonicals, the sitemap, robots.txt and llms.txt all build on it. */
export const SITE_URL = "https://ui.lscaturchio.xyz";

export const SITE_NAME = "lscaturchio UI";

export const SITE_DESCRIPTION = `A shadcn registry of the lscaturchio.xyz identity: ${CATALOG_TOTAL} tokens, components and patterns in warm paper and forest green, each one npx shadcn add away.`;

/** The 1200x630 card every page shares. */
export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "The lscaturchio.xyz identity as a shadcn registry: warm paper, forest green and gallery language",
};

const PERSON = {
  "@type": "Person",
  "@id": "https://lscaturchio.xyz/#person",
  name: "Lorenzo Scaturchio",
  url: "https://lscaturchio.xyz",
  sameAs: ["https://github.com/gr8monk3ys", "https://linkedin.com/in/lorenzo-scaturchio"],
};

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/`, description: SITE_DESCRIPTION, creator: { "@id": PERSON["@id"] } },
    {
      "@type": "SoftwareSourceCode",
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      url: `${SITE_URL}/`,
      codeRepository: "https://github.com/gr8monk3ys/ui",
      programmingLanguage: ["TypeScript", "CSS"],
      runtimePlatform: "React",
      license: "https://www.gnu.org/licenses/gpl-3.0.html",
      creator: { "@id": PERSON["@id"] },
    },
    PERSON,
  ] as Array<Record<string, unknown>>,
};

/** A page's title, description, canonical and og:url. og:url is set per page, or every page would share the layout's. */
export function pageMetadata(path: string, title: string | undefined, description: string): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, url: path, description, images: [OG_IMAGE] },
  };
}

/** Title, description and canonical for /components/<slug>, built from its catalog entry. */
export function categoryMetadata(slug: string): Metadata {
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) throw new Error(`No catalog category "${slug}"`);
  const { items, label } = category;
  const named = items.length > 5 ? `${items.slice(0, 4).join(", ")} and ${items.length - 4} more` : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
  return pageMetadata(
    `/components/${slug}`,
    `${label} components`,
    `${label} for shadcn/ui in the lscaturchio.xyz identity: ${named}, each running live with the line that installs it.`,
  );
}
