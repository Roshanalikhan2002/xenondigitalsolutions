import { ClosingSection } from "@/components/home/ClosingSection";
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
        title="Ideas,"
        highlight="built out."
        description="Every project here is an internal demonstration, not a named client engagement. Client-approved case studies will replace them when available."
        image="/work/motion-graphics.webp"
        imageAlt="Motion graphics concept project"
      />
      <section className="section-pad bg-paper">
        <Container>
          <WorkGrid />
        </Container>
      </section>
      <ClosingSection compact />
    </>
  );
}
