import { ServiceLayout } from "@/components/services/ServiceLayout";
import { motionService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Motion Graphics",
  description: "Animated titles, explainers, 3D brand elements, and short brand films.",
  path: "/services/motion-graphics",
});

export default function Page() {
  return <ServiceLayout content={motionService} />;
}
