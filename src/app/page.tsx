import { HomePage } from "@/components/home/HomePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Home",
  description:
    "AI automation software, AI agents and chatbots, and custom software, plus SEO, digital marketing, AI video editing, and motion graphics.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
