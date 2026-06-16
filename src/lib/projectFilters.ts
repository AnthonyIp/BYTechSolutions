import type { Projects } from "@/types/project";
import type { ProjectStatus } from "@/types/project";

export const ALL_FILTER = "all";

/** Unique, sorted list of technologies across all projects (for the filter bar). */
export function getTechnologies(projects: Projects): string[] {
  return [...new Set(projects.flatMap((p) => p.technologies))].sort((a, b) =>
    a.localeCompare(b)
  );
}

export function filterProjects(projects: Projects, filter: string): Projects {
  if (filter === ALL_FILTER) return projects;
  return projects.filter((p) => p.technologies.includes(filter));
}

/**
 * Hue used for the placeholder cover gradient + status dot, keyed by status.
 * Keeps the maquette's colour coding while real screenshots are added later.
 */
export const statusHue: Record<ProjectStatus, number> = {
  done: 162,
  demo: 230,
  concept: 280,
  inprogress: 85,
};
