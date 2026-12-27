"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import type { Project } from "@/content/projects";
import { markSiteAccess, setOpenModsIntent } from "@/lib/site-gate";

type Props = {
  count: number;
  shownLimit: number;
};

export function HomeModsColumn({ count, shownLimit }: Props) {
  const router = useRouter();
  const [mods, setMods] = useState<Project[] | null>(null);
  const [loading, setLoading] = useState(false);

  function openModsPage() {
    markSiteAccess();
    setOpenModsIntent();
    router.push("/work/");
  }

  async function revealMods() {
    markSiteAccess();
    setLoading(true);
    try {
      const { unlistedProjects } = await import("@/content/unlisted-projects");
      setMods(unlistedProjects);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Reveal className="index-col">
      <h3 className="t-mono index-kind">
        <button type="button" className="link" onClick={openModsPage}>
          Mods
        </button>
        <span className="index-count">{count}</span>
      </h3>
      <ul className="index-list">
        {mods ? (
          <>
            {mods.slice(0, shownLimit).map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}/`}
                  className="index-item"
                  rel="nofollow"
                  onClick={markSiteAccess}
                >
                  <span className="t-sub index-title">{p.title}</span>
                  <span className="index-short">{p.short}</span>
                  <span className="t-mono index-status">{p.status}</span>
                </Link>
              </li>
            ))}
            {mods.length > shownLimit && (
              <li>
                <button
                  type="button"
                  className="link t-mono"
                  onClick={openModsPage}
                >
                  All {mods.length} mods →
                </button>
              </li>
            )}
          </>
        ) : (
          <li>
            <button
              type="button"
              className="index-item index-item-btn"
              onClick={revealMods}
              disabled={loading}
              aria-expanded={false}
            >
              <span className="t-sub index-title">
                {loading ? "Loading mods…" : "Browse mods"}
              </span>
              <span className="index-short">
                Client-side UI and quality-of-life mods. Click to view on-site.
              </span>
              <span className="t-mono index-status">Click to reveal</span>
            </button>
          </li>
        )}
      </ul>
    </Reveal>
  );
}
