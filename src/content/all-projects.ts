import { projects, type Project } from "./projects";
import { unlistedProjects } from "./unlisted-projects";

/**
 * Server-side combined lookup for static route generation and log filtering.
 * Never import this from a client component, or unlisted projects will be
 * bundled into public pages.
 */
export const allProjects: Project[] = [...projects, ...unlistedProjects].sort(
  (a, b) => b.year - a.year,
);

export function getAnyProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export const unlistedProjectHrefs = new Set(
  unlistedProjects.map((p) => `/work/${p.slug}/`),
);
