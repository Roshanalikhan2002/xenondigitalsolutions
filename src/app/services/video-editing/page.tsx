import { ServiceLayout } from "@/components/services/ServiceLayout";
import { videoService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Animation Video Editing",
  description: "AI animation, motion graphics, brand films, and product videos edited for clear business communication.",
  path: "/services/video-editing",
});

export default function Page() {
  return <ServiceLayout content={videoService} />;
}
