import { ServiceLayout } from "@/components/services/ServiceLayout";
import { videoService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Video Editing",
  description: "Brand films, product videos, social cuts, and motion graphics edited for clear business communication.",
  path: "/services/video-editing",
});

export default function Page() {
  return <ServiceLayout content={videoService} />;
}
