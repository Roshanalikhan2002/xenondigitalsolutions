import { ClosingSection } from "@/components/home/ClosingSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PageHero } from "@/components/ui/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Process",
  description: "Xenon’s seven-step process from discovery and strategy through launch, support, and optimization.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="No black box."
        highlight="See every step."
        description="Each stage has a purpose, an output and a decision. Tap a step to see what happens in it."
        image="/engagement/see-progress.webp"
        imageAlt="Laptop showing work in progress"
      />
      <ProcessSection hideLink />
      <ClosingSection compact />
    </>
  );
}
