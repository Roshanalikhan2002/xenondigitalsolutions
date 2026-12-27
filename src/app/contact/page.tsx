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
        title="Tell us what you are trying to move forward."
        description="Share the business context, the systems you use today, and the outcome you need. We review inquiries in order and respond with next steps—not a generic pitch deck."
      />
      <section className="section-pad bg-paper">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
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
            <div className="mt-8 rounded-xl border border-line bg-navy-700 p-5">
              <h3 className="font-semibold text-white">Book a consultation</h3>
              {site.calendlyUrl ? (
                <Button href={site.calendlyUrl} className="mt-4 w-full">
                  Open scheduling
                </Button>
              ) : (
                <p className="mt-2 text-sm leading-6 text-muted">
                  Online scheduling can be connected to this page when a booking link is provided. Until then,
                  request a time in the project description.
                </p>
              )}
            </div>
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
            <p className="mt-4 text-xs leading-5 text-muted">
              This form currently runs in demo mode: details are validated in the browser and are not emailed or stored
              until a production inbox is connected.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
