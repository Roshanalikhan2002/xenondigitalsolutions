import { ServiceLayout } from "@/components/services/ServiceLayout";
import { softwareService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Custom Software Development",
  description: "Custom web applications, online stores, CRMs, dashboards, SaaS products, and APIs.",
  path: "/services/custom-software",
});

export default function Page() {
  return <ServiceLayout content={softwareService} />;
}
