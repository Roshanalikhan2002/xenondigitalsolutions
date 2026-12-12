import { ServiceLayout } from "@/components/services/ServiceLayout";
import { webService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Web & Ecommerce Development",
  description: "Business websites, Shopify stores, and conversion-focused web applications.",
  path: "/services/web-ecommerce",
});

export default function Page() {
  return <ServiceLayout content={webService} />;
}
