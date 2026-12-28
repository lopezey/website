"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { projectKinds, type Project } from "@/content/projects";
import { markSiteAccess, setOpenModsIntent } from "@/lib/site-gate";

type Props = {
  count: number;
  shownLimit: number;
};

const INTERACTIONS = ["scroll", "pointermove", "pointerdown", "keydown"];

/**
 * The Mods column of the home page index, set exactly like the other kinds.
 *
 * Mods are unlisted, so their names stay out of the exported HTML and load on
 * the visitor's first interaction, normally before the column is on screen.
 */
export function HomeModsColumn({ count, shownLimit }: Props) {
  const [mods, setMods] = useState<Project[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      const { unlistedProjects } = await import("@/content/unlisted-projects");
      if (signal.aborted) return;
      setMods(unlistedProjects);
      controller.abort();
    }

    for (const type of INTERACTIONS) {
      window.addEventListener(type, load, {
        once: true,
        passive: true,
        signal,
      });
    }
    return () => controller.abort();
  }, []);

  return (
    <Reveal className="index-col">
      <h3 className="t-mono index-kind">
        <Link
          href="/work/"
          className="link"
          onClick={() => {
            markSiteAccess();
            setOpenModsIntent();
          }}
        >
          {projectKinds.mod}
        </Link>
        <span className="index-count">{count}</span>
      </h3>
      <ul className="index-list">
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
      </ul>
    </Reveal>
  );
}
