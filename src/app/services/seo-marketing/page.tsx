import { ServiceLayout } from "@/components/services/ServiceLayout";
import { marketingService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "SEO & Digital Marketing",
  description: "Technical SEO, local SEO, content strategy, Google Ads, performance marketing, and Meta Ads without guaranteed-rank claims.",
  path: "/services/seo-marketing",
});

export default function Page() {
  return <ServiceLayout content={marketingService} />;
}
