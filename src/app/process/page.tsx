import { CtaBanner } from "@/components/ui/CtaBanner";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { processSteps } from "@/lib/content";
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
        title="A delivery model you can inspect at every stage."
        description="We do not hide work behind a black box. Each stage has a purpose, an output, and a decision."
      />
      <section className="section-pad bg-white">
        <Container>
          <ol className="space-y-0">
            {processSteps.map((step) => (
              <li key={step.number} className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8">
                <p className="text-sm font-semibold tracking-[0.16em] text-accent md:col-span-2">{step.number}</p>
                <h2 className="text-2xl font-semibold tracking-tight text-navy md:col-span-4">{step.title}</h2>
                <p className="text-[1.05rem] leading-7 text-muted md:col-span-6">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
