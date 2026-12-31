import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ClosingSection } from "@/components/home/ClosingSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitBanner } from "@/components/ui/SplitBanner";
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

// The second picture on each service page.
const bannerImages: Record<string, string> = {
  "ai-automation": "/work/ai-automation.webp",
  "ai-agents-chatbots": "/images/home/solution-rag.webp",
  "custom-software": "/images/home/solution-saas.webp",
  "video-editing": "/showcase/make-it-move.webp",
  "seo-marketing": "/images/home/solution-crm.webp",
  "motion-graphics": "/showcase/make-it-move.webp",
};

// Icons for the seven process steps, in the same order as processSteps.
const stepIcons = ["discover", "plan", "design", "build", "test", "launch", "support"];

export function ServiceLayout({ content }: { content: ServiceContent }) {
  const project = projects.find((item) => item.serviceSlugs[0] === content.relatedSlug);

  return (
    <>
      <PageHero eyebrow={content.eyebrow} title={content.title} description={content.description} image={project?.image}>
        <Button href="/contact" size="lg">
          Start Your Project
        </Button>
        {project ? (
          <Button href={`/work/${project.slug}`} variant="ghost" size="lg">
            See the concept project
          </Button>
        ) : null}
      </PageHero>

      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading eyebrow="What You Get" title="Capabilities" align="center" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.capabilities.map((item, index) => (
              <li
                key={item.title}
                className="rounded-3xl border border-line bg-navy-800 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60"
              >
                <p className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-black">
                  {index + 1}
                </p>
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <SplitBanner
        eyebrow={content.problemTitle}
        title="Here is how we fix it"
        text={content.problem}
        image={bannerImages[content.relatedSlug]}
        contain={bannerImages[content.relatedSlug].startsWith("/showcase/")}
      >
        <p className="mt-4 border-l-2 border-accent pl-4 text-base leading-7 text-white">{content.solution}</p>
      </SplitBanner>

      <section className="section-pad bg-navy">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Sound Familiar?" title="Where it helps" />
            <ul className="mt-6 space-y-3">
              {content.useCases.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl border border-line bg-navy-800 p-4 text-sm leading-6 text-white">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Tools" title="What we work with" />
            <ul className="mt-6 flex flex-wrap gap-2">
              {content.stack.map((item) => (
                <li key={item} className="rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm text-white">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-3xl border border-line bg-navy-800 p-6">
              <p className="font-semibold text-white">Seven steps, no surprises</p>
              <ol className="mt-4 flex flex-wrap gap-3">
                {processSteps.map((step, index) => (
                  <li key={step.number} className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-navy" title={step.title}>
                    <Image src={`/process/${stepIcons[index]}.webp`} alt={step.title} width={28} height={28} />
                  </li>
                ))}
              </ol>
              <Link href="/process" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-600">
                See the full process <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-pad border-t border-accent/25 bg-paper">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12 lg:pr-28 xl:pr-28">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="FAQ" title="Quick answers" />
          </div>
          <div className="lg:col-span-7">
            <Faq items={content.faqs} />
          </div>
        </Container>
      </section>
      <ClosingSection compact />
    </>
  );
}
