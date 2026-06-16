"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import type { Locale, Ui } from "@/types/content";
import type { Project, Projects } from "@/types/project";
import { ALL_FILTER, filterProjects, getTechnologies } from "@/lib/projectFilters";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectSkeleton } from "@/components/projects/ProjectSkeleton";
import { ProjectEmptyState } from "@/components/projects/ProjectEmptyState";
import { ProjectModal } from "@/components/projects/ProjectModal";

export function ProjectsSection({
  projects,
  ui,
  locale,
}: {
  projects: Projects;
  ui: Ui;
  locale: Locale;
}) {
  const [filter, setFilter] = useState<string>(ALL_FILTER);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Project | null>(null);

  const technologies = useMemo(() => getTechnologies(projects), [projects]);
  const filtered = useMemo(() => filterProjects(projects, filter), [projects, filter]);

  // Brief skeleton on first mount (mirrors the maquette's loading state).
  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section
      id="realisations"
      className="border-y border-border bg-bg-2 px-6 py-[clamp(64px,8vw,108px)]"
    >
      <div className="mx-auto max-w-site">
        <SectionHeading kicker={ui.workKicker} title={ui.workTitle} subtitle={ui.workSub} />

        <Reveal>
          <ProjectFilters
            technologies={technologies}
            active={filter}
            onChange={setFilter}
            allLabel={ui.filterAll}
          />
        </Reveal>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProjectSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <LayoutGroup>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((project) => (
                  <ProjectCard key={project.id} project={project} onOpen={setSelected} />
                ))}
              </AnimatePresence>
            </div>
          </LayoutGroup>
        ) : (
          <ProjectEmptyState
            title={ui.workEmptyTitle}
            subtitle={ui.workEmptySub}
            resetLabel={ui.workReset}
            onReset={() => setFilter(ALL_FILTER)}
          />
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            ui={ui}
            locale={locale}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
