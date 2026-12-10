import { categoryMetadata } from "@/components/gallery/seo";
import { BreadcrumbNav } from "@/components/patterns/breadcrumb-nav";
import { Section, SectionHeader } from "@/components/ui/section";
import { FormsDemos } from "./demos";

export const metadata = categoryMetadata("forms");

export default function FormsPage() {
  return (
    <main>
      <Section padding="compact">
        <BreadcrumbNav />
        <SectionHeader as="h1" index="05.1" eyebrow="CATALOG" title="Forms & inputs" />
        <FormsDemos />
      </Section>
    </main>
  );
}
