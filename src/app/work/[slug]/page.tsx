import { notFound } from "next/navigation";
import Link from "next/link";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Container } from "@/components/ui/Container";
import { ProjectCover } from "@/components/work/ProjectCover";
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
      <article>
        <Container className="py-10 lg:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Concept Project · {project.industry}</p>
          <h1 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-muted">{project.summary}</p>
          <p className="mt-4 text-sm text-white/70">{project.services.join(" · ")}</p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            <ProjectCover project={project} className="aspect-[21/9] min-h-52" />
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {blocks.map(([title, copy]) => (
              <section key={title}>
                <h2 className="text-xl font-semibold text-white">{title}</h2>
                <p className="mt-3 leading-7 text-muted">{copy}</p>
              </section>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted">
            <Link href="/work" className="font-medium text-accent hover:text-accent-600">
              Back to our work
            </Link>
          </p>
        </Container>
      </article>
      <CtaBanner />
    </>
  );
}
