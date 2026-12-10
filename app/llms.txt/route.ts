import { CATEGORIES, PATTERN_ITEMS, REGISTRY_BASE_URL, installCommand } from "@/components/gallery/catalog";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/components/gallery/seo";

export const dynamic = "force-static";

const item = (name: string) => `- [${name}](${REGISTRY_BASE_URL}/${name}.json): \`${installCommand(name)}\``;

/** Generated from the catalog, which tests/catalog.test.ts holds to registry.json, so it lists exactly what ships. */
export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Every item is a shadcn registry item: install it into a project that uses shadcn/ui with the command beside it. The theme item carries the tokens (colours, type scale, fonts) the components are drawn in. Source: https://github.com/gr8monk3ys/ui (GPL-3.0).

## Pages

- [Home](${SITE_URL}/): the tokens, type scale and a sample of the components
- [Components](${SITE_URL}/components): the whole catalog, live
- [Patterns](${SITE_URL}/patterns): the theme, behaviours and hooks
- [registry.json](${REGISTRY_BASE_URL}/registry.json): the machine-readable index

${CATEGORIES.map((c) => `## ${c.label}\n\n${c.description} [Live demos](${SITE_URL}/components/${c.slug})\n\n${c.items.map(item).join("\n")}`).join("\n\n")}

## Patterns and foundations

${PATTERN_ITEMS.map(item).join("\n")}

Made by Lorenzo Scaturchio (https://lscaturchio.xyz)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
