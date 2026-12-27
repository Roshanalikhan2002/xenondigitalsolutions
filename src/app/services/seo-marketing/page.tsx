import { ServiceLayout } from "@/components/services/ServiceLayout";
import { marketingService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "SEO & Digital Marketing",
  description: "Technical and local SEO, content, social media, Google Ads, and Meta Ads, measured together.",
  path: "/services/seo-marketing",
});

export default function Page() {
  return <ServiceLayout content={marketingService} />;
}
