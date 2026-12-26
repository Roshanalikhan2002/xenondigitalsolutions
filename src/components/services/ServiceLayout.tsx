import Link from "next/link";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Container } from "@/components/ui/Container";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCover } from "@/components/work/ProjectCover";
import { processSteps } from "@/lib/content";
import { projects } from "@/lib/projects";

export type ServiceContent = {
  eyebrow: string;
  title: string;
  description: string;
  problemTitle: string;
  problem: string;
  solutionTitle: string;
  solution: string;
  capabilities: { title: string; body: string }[];
  useCases: string[];
  stack: string[];
  faqs: { question: string; answer: string }[];
  relatedSlug: string;
};

export function ServiceLayout({ content }: { content: ServiceContent }) {
  const related = projects.filter((project) => project.serviceSlugs.includes(content.relatedSlug));

  return (
    <>
      <PageHero eyebrow={content.eyebrow} title={content.title} description={content.description} />
      <section className="section-pad bg-navy">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title={content.problemTitle} description={content.problem} />
          </div>
          <div className="rounded-2xl border border-line bg-navy-800 p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-white">{content.solutionTitle}</h2>
            <p className="mt-4 text-[1.05rem] leading-7 text-muted">{content.solution}</p>
          </div>
        </Container>
      </section>
      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading title="Capabilities" description="The work we take on inside this practice." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {content.capabilities.map((item) => (
              <article key={item.title} className="rounded-xl border border-line bg-navy-700 p-6">
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section-pad bg-navy">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Practical use cases" />
            <ul className="mt-6 space-y-3">
              {content.useCases.map((item) => (
                <li key={item} className="border-b border-line pb-3 text-sm leading-6 text-white">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading
              title="Technology and integrations"
              description="We select tools based on the problem, existing systems, and long-term ownership—not a fixed vendor list."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {content.stack.map((item) => (
                <span key={item} className="rounded-full border border-line bg-navy-800 px-3 py-1.5 text-sm text-white">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>
      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading title="Project workflow" description="The same seven-step model used across Xenon engagements." />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.number} className="rounded-xl border border-line bg-navy-700 p-5">
                <p className="text-xs font-semibold text-accent">{step.number}</p>
                <h3 className="mt-2 font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      {related.length ? (
        <section className="section-pad bg-navy">
          <Container>
            <SectionHeading title="Related concept projects" description="Demonstration work in this capability area." />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {related.map((project) => (
                <Link key={project.slug} href={`/work/${project.slug}`} className="group overflow-hidden rounded-2xl border border-line">
                  <ProjectCover project={project} />
                  <div className="p-5">
                    <h3 className="font-semibold text-white">{project.title}</h3>
                    <p className="mt-2 text-sm text-muted">{project.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}
      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading title="Frequently asked questions" />
          <div className="mt-8">
            <Faq items={content.faqs} />
          </div>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
