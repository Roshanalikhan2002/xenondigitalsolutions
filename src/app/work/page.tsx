import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { WorkGrid } from "@/components/work/WorkGrid";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Work",
  description: "Concept projects and internal demonstrations showing how Xenon presents strategy, product, and delivery.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Demonstration projects, clearly labeled."
        description="Client-approved case studies will replace these concepts when they are available. Until then, every project on this page is an internal demonstration—not a named client engagement."
      />
      <section className="section-pad bg-white">
        <Container>
          <WorkGrid />
        </Container>
      </section>
    </>
  );
}
