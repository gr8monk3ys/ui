import { categoryMetadata } from "@/components/gallery/seo";
import { BreadcrumbNav } from "@/components/patterns/breadcrumb-nav";
import { Section, SectionHeader } from "@/components/ui/section";
import { DataDemos } from "./demos";

export const metadata = categoryMetadata("data");

export default function DataPage() {
  return (
    <main>
      <Section padding="compact">
        <BreadcrumbNav />
        <SectionHeader as="h1" index="05.4" eyebrow="CATALOG" title="Data display" />
        <DataDemos />
      </Section>
    </main>
  );
}
