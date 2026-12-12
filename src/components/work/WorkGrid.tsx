"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ProjectCover } from "@/components/work/ProjectCover";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const serviceFilters = [
  { id: "all", label: "All" },
  { id: "ai-automation", label: "AI & Automation" },
  { id: "custom-software", label: "Custom Software" },
  { id: "web-ecommerce", label: "Web & Ecommerce" },
  { id: "seo-marketing", label: "SEO & Marketing" },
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
              service === filter.id ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy/30",
            )}
            onClick={() => setService(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-white">
            <ProjectCover project={project} />
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{project.industry}</p>
              <h2 className="mt-2 text-xl font-semibold text-navy group-hover:text-accent">{project.title}</h2>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-accent">Concept Project</p>
              <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
              <p className="mt-3 text-sm text-navy/70">{project.services.join(" · ")}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
