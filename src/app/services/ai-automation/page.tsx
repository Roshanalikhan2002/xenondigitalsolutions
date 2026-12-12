import { ServiceLayout } from "@/components/services/ServiceLayout";
import { aiService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI & Automation",
  description:
    "AI agents, chatbots, voice workflows, RAG assistants, and business automation designed around real operations.",
  path: "/services/ai-automation",
});

export default function Page() {
  return <ServiceLayout content={aiService} />;
}
