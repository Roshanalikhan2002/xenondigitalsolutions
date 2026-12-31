import { notFound } from "next/navigation";
import { ClosingSection } from "@/components/home/ClosingSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { getProject, projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.title} (Concept Project)`,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const blocks = [
    ["Challenge", project.challenge],
    ["Approach", project.approach],
    ["Solution", project.solution],
    ["Outcome", project.outcome],
  ];

  return (
    <>
      <PageHero
        eyebrow={`Concept Project · ${project.industry}`}
        title={project.title}
        description={project.summary}
        image={project.image}
      >
        <Button href="/contact" size="lg">
          Build something like this
        </Button>
        <Button href="/work" variant="ghost" size="lg">
          Back to our work
        </Button>
      </PageHero>
      <section className="section-pad bg-paper">
        <Container>
          <ul className="flex flex-wrap gap-2">
            {project.services.map((service) => (
              <li key={service} className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm text-white">
                {service}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {blocks.map(([title, copy], index) => (
              <section key={title} className="rounded-3xl border border-line bg-navy-800 p-6 sm:p-8">
                <p className="text-xs font-semibold text-accent">0{index + 1}</p>
                <h2 className="mt-2 text-xl font-semibold text-white">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{copy}</p>
              </section>
            ))}
          </div>
        </Container>
      </section>
      <ClosingSection compact />
    </>
  );
}
