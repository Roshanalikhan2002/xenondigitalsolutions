import Link from "next/link";
import { ArrowRight, Bot, Clapperboard, Code2, Globe2, LineChart, PenTool } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroBackdrop } from "@/components/visuals/HeroBackdrop";
import { ProjectCover } from "@/components/work/ProjectCover";
import { processSteps, whyPoints, industryDetails } from "@/lib/content";
import { projects } from "@/lib/projects";

const serviceCards = [
  {
    href: "/services/custom-software",
    icon: Code2,
    title: "Custom Software Development",
    description: "Purpose-built platforms, machine learning, and RAG chatbots—delivered as a complete software house.",
    items: ["Custom CRM & ERP", "SaaS Development", "Web Applications", "API Development", "Machine Learning", "RAG Chatbots", "Software House Delivery", "Business Management Systems"],
  },
  {
    href: "/services/ai-automation",
    icon: Bot,
    title: "AI & Business Automation",
    description: "Practical automation that reduces manual work across support, sales, and operations.",
    items: ["AI Agents", "AI Chatbots", "Voice Agents", "RAG Applications", "Workflow Automation", "CRM Automation"],
  },
  {
    href: "/services/web-ecommerce",
    icon: Globe2,
    title: "Web & Ecommerce Development",
    description: "Websites and stores designed for clarity, conversion, and long-term maintainability.",
    items: ["Business Websites", "Custom Web Applications", "Shopify Development", "Ecommerce Solutions", "UI/UX Design", "Website Optimization"],
  },
  {
    href: "/services/seo-marketing",
    icon: LineChart,
    title: "Digital Marketing & SEO",
    description: "Search, content, and paid programs that support pipeline—not vanity metrics.",
    items: ["Technical SEO", "Local SEO", "On-page SEO", "Content Strategy", "Google Ads", "Performance Marketing", "Meta Ads", "Social Media Marketing"],
  },
  {
    href: "/services/graphic-design",
    icon: PenTool,
    title: "Graphic Design",
    description: "Visual identity and layout systems that make a business look considered and consistent.",
    items: ["Brand Identity", "Logo Systems", "Marketing Collateral", "Social Creative", "Presentation Design", "UI Visual Language"],
  },
  {
    href: "/services/video-editing",
    icon: Clapperboard,
    title: "AI Animation Video Editing",
    description: "AI animation and edited video that explain the offer, support campaigns, and hold attention without gimmicks.",
    items: ["AI Animation", "Motion Graphics", "Product Videos", "Social Cuts", "Brand Films", "Launch Content"],
  },
];

const strip = [
  { label: "AI Software", href: "/services/custom-software" },
  { label: "Machine Learning", href: "/services/custom-software" },
  { label: "RAG Chatbots", href: "/services/custom-software" },
  { label: "AI Agents", href: "/services/ai-automation" },
  { label: "Software House", href: "/services/custom-software" },
];

export function HomePage() {
  return (
    <>
      <section className="relative min-h-[34rem] overflow-hidden bg-navy text-white sm:min-h-[38rem] lg:min-h-[calc(100svh-var(--header-h))]">
        <HeroBackdrop />
        <Container className="relative z-10 flex min-h-[34rem] items-center py-16 sm:min-h-[38rem] lg:min-h-[calc(100svh-var(--header-h))] lg:py-20">
          <div className="relative max-w-2xl">
            <div className="pointer-events-none absolute -inset-x-4 -inset-y-8 -z-10 bg-gradient-to-r from-navy via-navy/85 to-transparent sm:-inset-x-8" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Xenon Digital Solutions</p>
            <h1 className="display mt-4 text-4xl text-white sm:text-5xl lg:text-[3.35rem]">
              AI and ML Software That Moves Your Business Forward.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/78 sm:text-lg">
              A software house for AI agents, machine learning, RAG chatbots, and the custom systems your team actually
              uses.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="primary" size="lg">
                Let&apos;s Talk About Your Project
              </Button>
              <Button href="/services/custom-software" variant="ghost" size="lg">
                Explore Software Development
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white">
        <Container className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-5">
          {strip.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="bg-white px-4 py-5 text-center text-sm font-medium text-navy transition-colors hover:bg-paper"
            >
              {item.label}
            </Link>
          ))}
        </Container>
      </section>

      <section className="section-pad bg-paper">
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Introduction"
              title="Software built around AI, ML, and chatbots."
              description="Xenon is a software house. We design and build AI software, machine learning systems, and RAG chatbots around how your business actually works."
            />
            <p className="mt-6 max-w-xl text-[1.05rem] leading-7 text-muted">
              The work starts with the workflow, the data, and the decision a person still needs to make. Then we
              engineer the software, test it, and hand it over.
            </p>
            <Button href="/about" variant="secondary" className="mt-8">
              About Xenon
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {[
              ["AI software", "Agents, assistants, and product features built into the systems your team uses."],
              ["Machine learning", "Models for prediction, classification, and recommendations, checked against your data."],
              ["RAG chatbots", "Chatbots that answer from approved documents and hand off when the answer is uncertain."],
              ["Software house", "Discovery, design, engineering, testing, launch, and handover as one engagement."],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-xl border border-line bg-white p-5 shadow-card">
                <h3 className="text-base font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-white">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="Software first. AI, ML, and chatbots at the center."
            description="Custom software, machine learning, and chatbots lead the work. Marketing, design, and video support the product when the engagement needs them."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {serviceCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.href} className="flex flex-col rounded-2xl border border-line bg-paper/60 p-6 sm:p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy">{card.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{card.description}</p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {card.items.map((item) => (
                      <li key={item} className="text-sm text-navy/80">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href={card.href} className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-600">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-paper">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Our Work"
              title="Selected concept projects."
              description="Until client-approved case studies are published, these labeled demonstrations show how Xenon presents strategy, product, and delivery."
            />
            <Button href="/work" variant="secondary">
              View all work
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <Link key={project.slug} href={`/work/${project.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-white shadow-card">
                <ProjectCover project={project} />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{project.industry}</p>
                  <h3 className="mt-2 text-lg font-semibold text-navy group-hover:text-accent">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
                  <p className="mt-4 text-sm font-medium text-accent">View case study</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-white">
        <Container>
          <SectionHeading
            eyebrow="Why Xenon"
            title="Technology Built Around Your Business."
            description="We stay close to the operating reality of the company: people, systems, customers, and constraints."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {whyPoints.map((item) => (
              <div key={item.title} className="bg-white p-6 sm:p-7">
                <h3 className="text-base font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-navy">
        <Container>
          <SectionHeading
            invert
            eyebrow="Process"
            title="A seven-step engagement model."
            description="Clear stages, documented decisions, and no mystery between kickoff and launch."
          />
          <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.number} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-cyan">{step.number}</p>
                <h3 className="mt-3 text-base font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/65">{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <Button href="/process" variant="ghost">
              See the full process
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading
            eyebrow="Industries"
            title="Digital systems for different operating models."
            description="Every sector buys, hires, and serves customers differently. We adapt architecture and content to those differences—without implying certifications we do not hold."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industryDetails.map((industry) => (
              <Link
                key={industry.slug}
                href="/industries"
                className="rounded-xl border border-line bg-white p-5 transition-colors hover:border-navy/20"
              >
                <h3 className="text-base font-semibold text-navy">{industry.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{industry.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-white">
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
                <h3 className="font-semibold text-navy">{title}</h3>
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
