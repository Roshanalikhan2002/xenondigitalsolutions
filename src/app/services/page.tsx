import { ClosingSection } from "@/components/home/ClosingSection";
import { CapabilityStrip } from "@/components/ui/CapabilityStrip";
import { Container } from "@/components/ui/Container";
import { ImageCard } from "@/components/ui/ImageCard";
import { PageHero } from "@/components/ui/PageHero";
import { serviceCards } from "@/content/home";
import { projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { serviceNav } from "@/lib/site";

export const metadata = pageMeta({
  title: "Services",
  description:
    "AI automation software, AI agents and chatbots, custom software, SEO and digital marketing, AI video editing, and motion graphics.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Multiple services."
        highlight="One team."
        description="Automate the work, build the software and bring customers to it. Take one service or combine them."
        image="/showcase/why-choose-us-tools.webp"
        imageAlt="A multi-tool showing the six Xenon services"
        wide
      />
      <CapabilityStrip className="marquee bg-navy py-3" />
      <section className="section-pad bg-paper">
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceNav.map((service) => {
              // Each service page has a concept project that leads with the same service.
              const project = projects.find((item) => service.href.endsWith(`/${item.serviceSlugs[0]}`));
              return (
                <li key={service.href}>
                  <ImageCard
                    href={service.href}
                    image={project?.image ?? "/showcase/why-choose-us-tools.webp"}
                    title={service.title}
                    text={(project && serviceCards.summaries[project.slug]) || service.description}
                  />
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
      <ClosingSection compact />
    </>
  );
}
