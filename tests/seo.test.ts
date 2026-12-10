import { describe, expect, test } from "bun:test";

import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { GET as llmsTxt } from "../app/llms.txt/route";
import { CATEGORIES, PATTERN_ITEMS, installCommand } from "../components/gallery/catalog";
import { OG_IMAGE, SITE_URL, categoryMetadata, homeJsonLd } from "../components/gallery/seo";

const PUBLIC_PATHS = ["/", "/components", "/patterns", ...CATEGORIES.map((c) => `/components/${c.slug}`)];

describe("search and AI answer engines", () => {
  test("get a sitemap of every public page on the one canonical host", () => {
    expect(sitemap().map((entry) => entry.url).sort()).toEqual(PUBLIC_PATHS.map((path) => `${SITE_URL}${path === "/" ? "" : path}`).sort());
  });

  test("may crawl everything, and the AI search bots are named so a later rule can't shut them out by accident", () => {
    const { rules, sitemap: map } = robots();
    const agents = (Array.isArray(rules) ? rules : [rules]).flatMap((rule) => rule.userAgent ?? []);
    for (const bot of ["*", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "Claude-SearchBot", "Claude-User", "ClaudeBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Bingbot"]) {
      expect(agents).toContain(bot);
    }
    expect(map).toBe(`${SITE_URL}/sitemap.xml`);
  });

  test("see a distinct title, description and canonical on each category page", () => {
    const titles = new Set<unknown>();
    for (const category of CATEGORIES) {
      const metadata = categoryMetadata(category.slug);
      expect(metadata.alternates?.canonical).toBe(`/components/${category.slug}`);
      expect(metadata.openGraph?.url).toBe(`/components/${category.slug}`);
      expect(metadata.openGraph?.images).toEqual([OG_IMAGE]);
      expect(String(metadata.description).length).toBeGreaterThan(70);
      titles.add(metadata.title);
    }
    expect(titles.size).toBe(CATEGORIES.length);
  });

  test("read the registry, its source and its maker as JSON-LD", () => {
    const graph = homeJsonLd["@graph"];
    expect(graph.find((node) => node["@type"] === "WebSite")?.url).toBe(`${SITE_URL}/`);
    expect(graph.find((node) => node["@type"] === "SoftwareSourceCode")?.creator).toEqual({ "@id": "https://lscaturchio.xyz/#person" });
    expect(graph.find((node) => node["@type"] === "Person")?.["@id"]).toBe("https://lscaturchio.xyz/#person");
  });

  test("get an llms.txt with an install command for every item in the registry", async () => {
    const text = await llmsTxt().text();
    expect(text.startsWith("# lscaturchio UI\n")).toBe(true);
    for (const name of [...CATEGORIES.flatMap((c) => c.items), ...PATTERN_ITEMS]) expect(text).toContain(installCommand(name));
    expect(text).toContain("Made by Lorenzo Scaturchio (https://lscaturchio.xyz)");
  });
});
