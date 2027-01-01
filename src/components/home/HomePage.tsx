import Link from "next/link";
import { AboutSection } from "@/components/home/AboutSection";
import { ClosingSection } from "@/components/home/ClosingSection";
import { EngagementSection } from "@/components/home/EngagementSection";
import { FaqSection } from "@/components/home/FaqSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { Showcase } from "@/components/home/Showcase";
import { ShowreelSection } from "@/components/home/ShowreelSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { WaysToStartSection } from "@/components/home/WaysToStartSection";
import { Button } from "@/components/ui/Button";
import { CapabilityStrip } from "@/components/ui/CapabilityStrip";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroBackdrop } from "@/components/visuals/HeroBackdrop";
import { ProjectCover } from "@/components/work/ProjectCover";
import { hero, serviceCards } from "@/content/home";
import { projects } from "@/lib/projects";

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white min-h-[calc(100svh-var(--header-h))] sm:min-h-[38rem] lg:min-h-[calc(100svh-var(--header-h))]">
        <HeroBackdrop />
        <Container className="relative z-10 flex items-center pb-10 pt-8 min-h-[calc(100svh-var(--header-h))] sm:min-h-[38rem] sm:py-16 lg:min-h-[calc(100svh-var(--header-h))] lg:py-20">
          <div className="relative max-w-2xl">
            {/* A blurred shade, so the text stays readable and no box edge shows over the video. */}
            <div className="pointer-events-none absolute -inset-y-6 -left-6 right-1/3 -z-10 rounded-full bg-navy/60 blur-3xl sm:-inset-y-12 sm:-left-12 lg:-right-12" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{hero.label}</p>
            <h1 className="display mt-4 text-4xl text-white sm:text-5xl lg:text-[3.35rem]">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/78 sm:text-lg">
              {hero.text}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={hero.primary.href} variant="primary" size="lg">
                {hero.primary.label}
              </Button>
              <Button href={hero.secondary.href} variant="ghost" size="lg">
                {hero.secondary.label}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CapabilityStrip />

      <section className="section-pad bg-paper">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={serviceCards.label}
              title={serviceCards.title}
              description={serviceCards.text}
            />
            <Button href="/services" variant="secondary">
              View all services
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <Link key={project.slug} href={`/services/${project.serviceSlugs[0]}`} className="group overflow-hidden rounded-2xl border border-line bg-navy-700 shadow-card">
                <ProjectCover project={project} />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{project.industry}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white group-hover:text-accent">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{serviceCards.summaries[project.slug]}</p>
                  <p className="mt-4 text-sm font-medium text-accent">See how it works</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">{serviceCards.note}</p>
        </Container>
      </section>

      <SolutionsSection />

      <AboutSection />

      <IndustriesSection />

      <ShowreelSection />

      <ProcessSection />

      <EngagementSection />

      <WaysToStartSection />

      <Showcase />

      <TestimonialsSection />

      <FaqSection />

      <ClosingSection />
    </>
  );
}
