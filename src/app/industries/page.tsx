import { CtaBanner } from "@/components/ui/CtaBanner";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { industryDetails } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries",
  description:
    "Digital solutions for healthcare, real estate, ecommerce, professional services, education, finance, automotive, and startups.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="The same engineering discipline, applied to different buying journeys."
        description="We adapt information architecture, workflows, and marketing to how each sector operates. We do not imply regulatory certifications unless they are part of a defined engagement."
      />
      <section className="section-pad bg-white">
        <Container className="grid gap-6 md:grid-cols-2">
          {industryDetails.map((industry) => (
            <article key={industry.slug} id={industry.slug} className="rounded-2xl border border-line p-7">
              <h2 className="text-xl font-semibold tracking-tight text-navy">{industry.name}</h2>
              <p className="mt-3 text-[1.05rem] leading-7 text-muted">{industry.summary}</p>
            </article>
          ))}
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
