import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectArticle } from "@/components/ProjectArticle";
import { UnlistedProjectView } from "@/components/UnlistedProjectView";
import { allProjects, getAnyProject } from "@/content/all-projects";
import { adjacentProjects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

/**
 * Static export cannot generate pages on demand, so the slug set is closed at
 * build time and anything outside it is a 404 rather than a render attempt.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

// params is a Promise in Next 16 — synchronous access was removed.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getAnyProject(slug);
  if (!project) return {};

  if (project.unlisted) {
    return {
      title: "Projects",
      description: "Project details available from lopezey.com.",
      openGraph: null,
      twitter: null,
      robots: {
        index: false,
        follow: false,
        nocache: true,
        noimageindex: true,
        googleBot: {
          index: false,
          follow: false,
          noimageindex: true,
        },
      },
    };
  }

  return pageMetadata(project.title, project.tagline, `/work/${project.slug}/`);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getAnyProject(slug);
  if (!project) notFound();

  if (project.unlisted) {
    return <UnlistedProjectView slug={project.slug} />;
  }

  const { prev, next } = adjacentProjects(slug);

  return <ProjectArticle project={project} prev={prev} next={next} />;
}
