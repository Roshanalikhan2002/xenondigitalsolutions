import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    "/services/ai-automation",
    "/services/ai-agents-chatbots",
    "/services/custom-software",
    "/services/seo-marketing",
    "/services/motion-graphics",
    "/services/video-editing",
    "/industries",
    "/work",
    "/process",
    "/contact",
    "/privacy",
    "/terms",
    ...projects.map((project) => `/work/${project.slug}`),
  ];

  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
