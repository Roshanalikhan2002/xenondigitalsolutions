import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: `How ${site.name} handles information submitted through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This policy describes how this website handles information. It is a working document for the current deployment and should be reviewed by counsel before production launch."
      />
      <Container className="section-pad max-w-3xl space-y-8 text-[1.05rem] leading-7 text-muted">
        <section>
          <h2 className="text-xl font-semibold text-white">Information we collect</h2>
          <p className="mt-3">
            If you use the contact form, you may provide your name, business email, company name, phone number, service
            interest, budget range, and project description. We also collect standard technical logs such as IP address
            and browser type when hosted in production.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">How we use it</h2>
          <p className="mt-3">
            Inquiry data is used to respond to your request and to evaluate whether we can help. We do not sell personal
            information. We do not use form submissions for unrelated marketing unless you ask us to stay in touch.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Where inquiries are stored</h2>
          <p className="mt-3">
            When you send the contact form or the chat box, your inquiry is saved in Google Sheets and sent to our team by
            email. Google processes this data for us. To ask us to delete your inquiry, contact us using the details below.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Cookies</h2>
          <p className="mt-3">
            This site does not set advertising cookies. Hosting and analytics providers, if added later, will be listed
            here.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p className="mt-3">
            Privacy questions can be sent through the{" "}
            <a href="/contact" className="font-medium text-accent">
              contact form
            </a>
            {site.contactEmail ? (
              <>
                {" "}
                or {site.contactEmail}
              </>
            ) : null}
            .
          </p>
        </section>
      </Container>
    </>
  );
}
