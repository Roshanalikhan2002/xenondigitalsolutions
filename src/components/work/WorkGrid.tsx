"use client";

import { useMemo, useState } from "react";
import { ImageCard } from "@/components/ui/ImageCard";
import { serviceCards } from "@/content/home";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const serviceFilters = [
  { id: "all", label: "All" },
  { id: "ai-automation", label: "AI Automation" },
  { id: "ai-agents-chatbots", label: "Agents & Chatbots" },
  { id: "custom-software", label: "Custom Software" },
  { id: "seo-marketing", label: "SEO & Marketing" },
  { id: "video-editing", label: "Video Editing" },
  { id: "motion-graphics", label: "Motion Graphics" },
];

export function WorkGrid() {
  const [service, setService] = useState("all");
  const filtered = useMemo(
    () => (service === "all" ? projects : projects.filter((project) => project.serviceSlugs.includes(service))),
    [service],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by service">
        {serviceFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={service === filter.id}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm transition-colors",
              service === filter.id ? "border-accent bg-accent text-black" : "border-line bg-navy-800 text-white hover:border-white/35",
            )}
            onClick={() => setService(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <li key={project.slug}>
            <ImageCard
              href={`/work/${project.slug}`}
              image={project.image!}
              eyebrow={project.industry}
              title={project.title}
              text={serviceCards.summaries[project.slug]}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
