import Link from "next/link";
import { Bot, Clapperboard, Code2, Cpu, LineChart, Shapes } from "lucide-react";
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
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroBackdrop } from "@/components/visuals/HeroBackdrop";
import { ProjectCover } from "@/components/work/ProjectCover";
import { hero, serviceCards } from "@/content/home";
import { projects } from "@/lib/projects";

const strip = [
  { label: "AI Automation", icon: Cpu, href: "/services/ai-automation" },
  { label: "AI Agents & Chatbots", icon: Bot, href: "/services/ai-agents-chatbots" },
  { label: "Custom Software", icon: Code2, href: "/services/custom-software" },
  { label: "SEO & Marketing", icon: LineChart, href: "/services/seo-marketing" },
  { label: "AI Video Editing", icon: Clapperboard, href: "/services/video-editing" },
  { label: "Motion Graphics", icon: Shapes, href: "/services/motion-graphics" },
];

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white sm:min-h-[38rem] lg:min-h-[calc(100svh-var(--header-h))]">
        <HeroBackdrop />
        <Container className="relative z-10 flex items-center pb-10 pt-8 sm:min-h-[38rem] sm:py-16 lg:min-h-[calc(100svh-var(--header-h))] lg:py-20">
          <div className="relative max-w-2xl">
            <div className="pointer-events-none absolute -inset-x-4 -inset-y-8 -z-10 bg-gradient-to-r from-navy via-navy/85 to-transparent sm:-inset-x-8" />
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

      <section className="marquee bg-navy pb-8 sm:pb-12" aria-label="Capabilities">
        <div className="marquee-track">
          {/* Two identical halves: the track moves left by one half, then loops without a jump. */}
          {[0, 1].map((half) => (
            <ul key={half} className="flex flex-1 shrink-0" aria-hidden={half === 1}>
              {[...strip, ...strip].map((item, index) => {
                const duplicate = half === 1 || index >= strip.length;
                return (
                  <li key={index} className="min-w-[13rem] flex-1 sm:min-w-[15rem]" aria-hidden={duplicate}>
                    <Link
                      href={item.href}
                      tabIndex={duplicate ? -1 : undefined}
                      className="flex h-full items-center justify-center gap-3 whitespace-nowrap px-4 py-5 text-sm font-medium text-white"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-black">
                        <item.icon className="h-[1.125rem] w-[1.125rem]" aria-hidden />
                      </span>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </section>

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
              <Link key={project.slug} href={`/work/${project.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-navy-700 shadow-card">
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
