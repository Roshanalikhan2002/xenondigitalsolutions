import { ServiceLayout } from "@/components/services/ServiceLayout";
import { softwareService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Custom Software Development",
  description: "Custom CRM, ERP, SaaS, APIs, and internal platforms built around your workflows.",
  path: "/services/custom-software",
});

export default function Page() {
  return <ServiceLayout content={softwareService} />;
}
