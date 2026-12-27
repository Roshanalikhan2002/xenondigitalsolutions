import Link from "next/link";
import { Bot, Clapperboard, Code2, Cpu, LineChart, Shapes } from "lucide-react";
import { AboutSection } from "@/components/home/AboutSection";
import { Showcase } from "@/components/home/Showcase";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroBackdrop } from "@/components/visuals/HeroBackdrop";
import { ProjectCover } from "@/components/work/ProjectCover";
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Xenon Digital Solutions</p>
            <h1 className="display mt-4 text-4xl text-white sm:text-5xl lg:text-[3.35rem]">
              AI Software That Does the Busywork for You.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/78 sm:text-lg">
              We build AI automation, chatbots and custom software, then bring customers to it with SEO, video and motion.
              Start with one workflow and grow from there.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="primary" size="lg">
                Start With One Workflow
              </Button>
              <Button href="/services" variant="ghost" size="lg">
                See Our Services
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
                      className="flex h-full items-center justify-center gap-3 whitespace-nowrap px-4 py-5 text-sm font-medium text-white transition-colors hover:bg-navy-800"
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

      <Showcase />

      <section className="section-pad bg-paper">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Services"
              title="Six services, shown through concept projects."
              description="Each card is an internal demonstration of what we build, not a client case study."
            />
            <Button href="/services" variant="secondary">
              View all services
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.slice(0, 6).map((project) => (
              <Link key={project.slug} href={`/work/${project.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-navy-700 shadow-card">
                <ProjectCover project={project} />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{project.industry}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white group-hover:text-accent">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
                  <p className="mt-4 text-sm font-medium text-accent">See how it works</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <AboutSection />

      <section className="section-pad bg-navy">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Collaboration"
              title="How we work with clients."
              description="Verified testimonials will appear here when clients authorize them. Until then, this is how an engagement typically feels from the other side of the table."
            />
          </div>
          <div className="grid gap-4 md:grid-cols-3 lg:col-span-7">
            {[
              ["Direct access", "You work with the people designing and building the system, not a rotating account layer."],
              ["Written decisions", "Scope, assumptions, and trade-offs are documented so the project can survive busy weeks."],
              ["No invented proof", "We do not publish logos, quotes, or metrics that we cannot stand behind."],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-xl border border-line p-5">
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
