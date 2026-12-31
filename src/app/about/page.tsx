import { AboutSection } from "@/components/home/AboutSection";
import { ClosingSection } from "@/components/home/ClosingSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageCard } from "@/components/ui/ImageCard";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "Xenon Digital Solutions is a technology and digital growth partner serving businesses across the United States and worldwide.",
  path: "/about",
});

const values = [
  {
    image: "/engagement/start-with-one-workflow.webp",
    title: "Business First",
    text: "Technology is planned around your operations and customers, not around a preferred stack.",
  },
  {
    image: "/engagement/people-check-ai.webp",
    title: "Practical AI",
    text: "Automation goes where it cuts cost or delay, with a person checking where it matters.",
  },
  {
    image: "/engagement/stay-in-control.webp",
    title: "Yours To Keep",
    text: "Clear scope, visible progress and a documented handover. Support continues after launch.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A technology partner for"
        highlight="less busywork."
        description="We build AI automation, chatbots and custom software, then help you grow with marketing, video and motion."
        image="/showcase/make-it-move.webp"
        imageAlt="A designer animating a composition on a large screen"
        contain
      >
        <Button href="/contact" size="lg">
          Start Your Project
        </Button>
        <Button href="/services" variant="ghost" size="lg">
          See Our Services
        </Button>
      </PageHero>
      <AboutSection hideLink />
      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading
            eyebrow="What We Believe"
            title="Less noise, more systems your team will use"
            description="We do not publish invented client logos, awards or performance claims. When a ready-made tool is the better choice, we say so."
            align="center"
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <li key={value.title}>
                <ImageCard {...value} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ClosingSection compact />
    </>
  );
}
