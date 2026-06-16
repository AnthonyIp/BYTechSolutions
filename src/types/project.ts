import type { z } from "zod";
import type { projectSchema, projectsSchema } from "@/lib/validations";

export type ProjectStatus = "done" | "demo" | "inprogress" | "concept";

export type Project = z.infer<typeof projectSchema>;
export type Projects = z.infer<typeof projectsSchema>;
