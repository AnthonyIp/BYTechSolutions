import "server-only";
import type { Locale } from "@/types/content";
import type { Projects } from "@/types/project";
import { projectsSchema } from "@/lib/validations";

export async function getProjects(locale: Locale): Promise<Projects> {
  const data = await import(`@/data/${locale}/projects.json`).then((m) => m.default);
  return projectsSchema.parse(data);
}
