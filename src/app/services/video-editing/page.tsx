import { ServiceLayout } from "@/components/services/ServiceLayout";
import { videoService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Video Editing",
  description: "AI-assisted video editing with captions, colour, clean voice, and social media versions.",
  path: "/services/video-editing",
});

export default function Page() {
  return <ServiceLayout content={videoService} />;
}
