import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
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
        title="Multiple services. One team."
        description="Automate the work, build the software, and bring customers to it. Take one service or combine them."
      />
      <section className="section-pad bg-navy">
        <Container className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceNav.map((service) => (
            <Link key={service.href} href={service.href} className="group rounded-2xl border border-line bg-navy-800 p-8">
              <h2 className="text-2xl font-semibold tracking-tight text-white group-hover:text-accent">{service.title}</h2>
              <p className="mt-3 text-[1.05rem] leading-7 text-muted">{service.description}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent">
                View service <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
