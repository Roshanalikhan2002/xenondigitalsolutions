import { ServiceLayout } from "@/components/services/ServiceLayout";
import { graphicService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Graphic Design",
  description: "Brand identity, marketing layouts, and visual systems for websites, products, and campaigns.",
  path: "/services/graphic-design",
});

export default function Page() {
  return <ServiceLayout content={graphicService} />;
}
