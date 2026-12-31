import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Us",
  description: "Tell Xenon Digital Solutions about the automation, chatbot, software, marketing, or video project you have in mind.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Got a task to drop?"
        highlight="Tell us."
        description="Share your business, the tools you use today and the outcome you need. We reply with next steps, not a generic pitch deck."
        image="/engagement/agree-the-scope.webp"
        imageAlt="A written scope of work"
      />
      <section className="section-pad bg-paper">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="h-fit rounded-3xl border border-line bg-navy-800 p-6 sm:p-8 lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-white">Start a conversation</h2>
            <p className="mt-4 text-[1.05rem] leading-7 text-muted">
              Use the form for project inquiries.
            </p>
            <address className="mt-4 text-sm not-italic leading-6 text-muted">
              <span className="block font-semibold text-white">Company address</span>
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </address>
            {site.contactEmail ? (
              <p className="mt-4 text-sm">
                Email:{" "}
                <a className="font-medium text-accent" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>
              </p>
            ) : (
              <p className="mt-4 text-sm leading-6 text-muted">
                A public inbox has not been configured in this deployment. The form is the supported channel.
              </p>
            )}
            {site.bookingUrl ? (
              <div className="mt-8 rounded-xl border border-line bg-navy-700 p-5">
                <h3 className="font-semibold text-white">Book a consultation</h3>
                <Button href={site.bookingUrl} className="mt-4 w-full">
                  Open scheduling
                </Button>
              </div>
            ) : null}
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
