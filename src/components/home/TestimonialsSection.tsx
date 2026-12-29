import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clientFeedback } from "@/content/home";

export function TestimonialsSection() {
  if (clientFeedback.testimonials.length === 0) return null;

  return (
    <section className="section-pad border-t border-accent/25 bg-navy">
      <Container>
        <SectionHeading eyebrow={clientFeedback.label} title={clientFeedback.title} align="center" />
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {clientFeedback.testimonials.map((item) => (
            <li key={`${item.name}-${item.company}`} className="rounded-xl border border-line bg-navy-800 p-6 sm:p-8">
              <figure className="flex h-full flex-col">
                <blockquote className="text-[1.05rem] leading-7 text-white">“{item.quote}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  {item.photo ? (
                    <Image src={item.photo} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                  ) : null}
                  <span className="text-sm leading-5">
                    <span className="block font-semibold text-white">{item.name}</span>
                    <span className="block text-muted">
                      {item.role}, {item.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
