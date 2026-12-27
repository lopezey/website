"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  projectKinds,
  projects,
  type Project,
  type ProjectKind,
} from "@/content/projects";
import { consumeOpenModsIntent, markSiteAccess } from "@/lib/site-gate";
import { workCoverClass, workCoverLoading } from "@/lib/work-card";

const kinds = Object.keys(projectKinds) as ProjectKind[];

function isPublicKind(
  value: string | null,
): value is Exclude<ProjectKind, "mod"> {
  return value !== null && value !== "mod" && value in projectKinds;
}

/**
 * The project cards with a kind filter on top.
 *
 * Like the gallery walls, the filter is read from `location.search` in an
 * effect rather than with `useSearchParams`, so every public card stays in the
 * exported HTML, and choosing a kind replaces the URL instead of pushing a
 * history entry. Unlisted mods are never read from `?kind=mod` on cold load
 * and are only loaded dynamically after an on-site click.
 */
export function WorkGrid() {
  const [kind, setKind] = useState<ProjectKind | null>(null);
  const [mods, setMods] = useState<Project[] | null>(null);

  async function loadMods() {
    if (mods !== null) return;
    const mod = await import("@/content/unlisted-projects");
    setMods(mod.unlistedProjects);
  }

  // Apply whatever public kind the URL asked for, or honor an on-site intent
  // to open the Mods tab without placing `kind=mod` in the URL.
  useEffect(() => {
    let cancelled = false;

    const applyPublicFromUrl = () => {
      const fromUrl = new URLSearchParams(window.location.search).get("kind");
      setKind(isPublicKind(fromUrl) ? fromUrl : null);
    };

    if (consumeOpenModsIntent()) {
      markSiteAccess();
      const url = new URL(window.location.href);
      if (url.searchParams.has("kind")) {
        url.searchParams.delete("kind");
        window.history.replaceState(null, "", url);
      }
      import("@/content/unlisted-projects").then((mod) => {
        if (!cancelled) {
          setMods(mod.unlistedProjects);
          setKind("mod");
        }
      });
    } else {
      applyPublicFromUrl();
    }

    window.addEventListener("popstate", applyPublicFromUrl);
    return () => {
      cancelled = true;
      window.removeEventListener("popstate", applyPublicFromUrl);
    };
  }, []);

  function choose(next: ProjectKind | null) {
    const url = new URL(window.location.href);
    if (next === "mod") {
      markSiteAccess();
      setKind("mod");
      url.searchParams.delete("kind");
      window.history.replaceState(null, "", url);
      void loadMods();
      return;
    }

    setKind(next);
    if (next) url.searchParams.set("kind", next);
    else url.searchParams.delete("kind");
    window.history.replaceState(null, "", url);
  }

  const shown =
    kind === "mod"
      ? (mods ?? [])
      : kind
        ? projects.filter((p) => p.kind === kind)
        : projects;

  return (
    <>
      <div className="filters">
        <div className="filter-row" role="group" aria-label="Filter by kind">
          <span className="t-mono filter-legend" aria-hidden="true">
            Kind
          </span>
          <button
            type="button"
            className="chip t-mono"
            aria-pressed={kind === null}
            onClick={() => choose(null)}
          >
            All
          </button>
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              className="chip t-mono"
              aria-pressed={kind === k}
              onClick={() => choose(kind === k ? null : k)}
            >
              {projectKinds[k]}
            </button>
          ))}
        </div>
        <p className="t-mono filter-count" role="status">
          {kind === "mod" && mods === null
            ? "Loading mods…"
            : `${shown.length} ${shown.length === 1 ? "project" : "projects"}`}
        </p>
      </div>

      <ul className="proj-grid">
        {shown.map((p, i) => (
          <li key={`${kind ?? "all"}-${p.slug}`}>
            <Link
              href={`/work/${p.slug}/`}
              className="proj-card"
              rel={p.unlisted ? "nofollow" : undefined}
              onClick={p.unlisted ? markSiteAccess : undefined}
            >
              {p.cover ? (
                /* A portrait cover is a phone screenshot and a square one is
                   a logo. Letterboxing them into the same frame as the
                   landscape ones keeps the grid even. */
                <div className={workCoverClass(p.cover)}>
                  <Image
                    src={p.cover.src}
                    alt={p.cover.alt}
                    width={p.cover.width}
                    height={p.cover.height}
                    sizes="(max-width: 56rem) 92vw, 46vw"
                    loading={workCoverLoading(i)}
                  />
                </div>
              ) : (
                /* No screenshot yet: set the name instead of faking one. */
                <div className="proj-cover proj-cover-type" aria-hidden="true">
                  <span className="t-head split split-on">{p.title}</span>
                </div>
              )}
              <div className="proj-meta">
                <span className="t-mono proj-status">{p.status}</span>
                <span className="t-mono proj-year">
                  {projectKinds[p.kind]} · {p.year}
                </span>
              </div>
              <h2 className="t-head proj-title">{p.title}</h2>
              <p className="proj-tagline">{p.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
