"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ProjectArticle } from "@/components/ProjectArticle";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import {
  canAccessUnlisted,
  markSiteAccess,
  readSiteAccess,
  setOpenModsIntent,
} from "@/lib/site-gate";

const subscribeNoop = () => () => {};
const getServerAccess = () => false;
const getClientAccess = () =>
  canAccessUnlisted({
    storageValue: readSiteAccess(),
    referrer: document.referrer,
    origin: window.location.origin,
  });

type LoadedProject = {
  project: Project;
  prev: Project | null;
  next: Project | null;
};

export function UnlistedProjectView({ slug }: { slug: string }) {
  const allowed = useSyncExternalStore(
    subscribeNoop,
    getClientAccess,
    getServerAccess,
  );
  const [loaded, setLoaded] = useState<LoadedProject | null>(null);

  useEffect(() => {
    if (!allowed) {
      window.location.replace("/work/");
      return;
    }

    markSiteAccess();
    let cancelled = false;

    import("@/content/unlisted-projects").then((mod) => {
      if (cancelled) return;
      const project = mod.getUnlistedProject(slug);
      if (!project) {
        window.location.replace("/work/");
        return;
      }
      const { prev, next } = mod.adjacentUnlistedProjects(slug);
      setLoaded({ project, prev, next });
      document.title = `${project.title} · ${site.name}`;
    });

    return () => {
      cancelled = true;
    };
  }, [allowed, slug]);

  if (!allowed || !loaded || loaded.project.slug !== slug) {
    return null;
  }

  return (
    <ProjectArticle
      project={loaded.project}
      prev={loaded.prev}
      next={loaded.next}
      backLink={
        <Link
          href="/work/"
          className="link t-mono"
          onClick={() => {
            markSiteAccess();
            setOpenModsIntent();
          }}
        >
          ← Mods
        </Link>
      }
    />
  );
}
