import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Flag, Lightbulb, Rocket, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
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

/* A story layout, deliberately unlike the service pages: wide picture first, then a timeline. */
export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const steps = [
    { title: "Challenge", copy: project.challenge, icon: Search },
    { title: "Approach", copy: project.approach, icon: Lightbulb },
    { title: "Solution", copy: project.solution, icon: Rocket },
    { title: "Outcome", copy: project.outcome, icon: Flag },
  ];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="bg-navy">
      <header className="bg-[radial-gradient(ellipse_at_top,rgba(249,112,35,0.28),transparent_60%)]">
        <Container className="pt-8 text-center sm:pt-12">
          <Link
            href={`/services/${project.serviceSlugs[0]}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to the service
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            Concept Project · {project.industry}
          </p>
          <h1 className="display mx-auto mt-3 max-w-3xl text-4xl text-white sm:text-6xl">{project.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">{project.summary}</p>
          {project.image ? (
            <div className="relative mx-auto mt-10 aspect-[16/10] max-w-4xl overflow-hidden rounded-[2rem] border-2 border-accent shadow-[0_0_90px_rgba(249,112,35,0.3)]">
              <Image src={project.image} alt="" fill priority sizes="(min-width: 960px) 896px, 100vw" className="object-cover" />
            </div>
          ) : null}
        </Container>
      </header>

      <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <aside className="lg:col-span-4">
          <div className="rounded-3xl bg-accent p-6 text-black sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <h2 className="text-xl font-bold">In this project</h2>
            <ul className="mt-4 space-y-2">
              {project.services.map((service) => (
                <li key={service} className="border-b border-black/20 pb-2 text-sm font-semibold">
                  {service}
                </li>
              ))}
            </ul>
            <Button href="/contact" variant="invert" className="mt-6 w-full">
              Build something like this
            </Button>
          </div>
        </aside>
        <ol className="relative space-y-10 lg:col-span-8">
          {/* The line that joins the four steps. */}
          <span className="absolute bottom-6 left-6 top-6 w-0.5 bg-gradient-to-b from-accent to-transparent" aria-hidden />
          {steps.map((step) => (
            <li key={step.title} className="relative flex gap-5 sm:gap-7">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-navy text-accent">
                <step.icon className="h-5 w-5" aria-hidden />
              </span>
              <div className="pt-1">
                <h2 className="display text-2xl text-white sm:text-3xl">{step.title}</h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      <Container className="pb-16">
        <Link
          href={`/work/${next.slug}`}
          className="group flex items-center justify-between gap-4 border-y border-line py-8"
        >
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Next project</span>
            <span className="display mt-2 block text-2xl text-white group-hover:text-accent sm:text-4xl">{next.title}</span>
          </span>
          <ArrowRight className="h-8 w-8 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-2" aria-hidden />
        </Link>
      </Container>
    </article>
  );
}
