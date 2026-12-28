import type { Project } from "./projects";

/**
 * Unlisted projects: excluded from sitemap.xml, initial HTML on `/` and
 * `/work/`, and public adjacent navigation. Loaded dynamically only after a
 * visitor interacts on the site.
 */
const allUnlistedProjects: Project[] = [
  {
    slug: "gear-hud",
    kind: "mod",
    unlisted: true,
    short:
      "A Guilty Gear Strive-style HUD and character select mod for YOMI Hustle.",
    title: "Gear HUD",
    tagline:
      "A client-side Guilty Gear HUD and character select overhaul for Your Only Move Is HUSTLE, out on the Steam Workshop.",
    year: 2026,
    role: "Solo",
    status: "Released",
    stack: ["Godot", "GDScript", "Shaders", "Steam Workshop"],
    links: {
      live: "https://steamcommunity.com/sharedfiles/filedetails/?id=3860118776",
      liveLabel: "Get it on the Workshop",
      modio: "https://mod.io/g/youronlymoveishustle/m/gear-hud",
    },
    cover: {
      src: "/work/gear-hud.webp",
      alt: "The words GEAR HUD in big pixel letters on Gear HUD's KO screen, with a red YOMI HUSTLE tag. Ninja stands over a knocked-out Cowboy between two diagonal red lines, and the match HUD is blurred behind them.",
      width: 1920,
      height: 1080,
    },
    shots: [
      {
        id: "counter",
        src: "/shots/gear-hud/counter.webp",
        caption: "Counter hit",
        alt: "COUNTER! fills the screen in cream pixel letters with a cut running through them as Ninja hits Cowboy, under the Gear HUD health bars and clock.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "combo",
        src: "/shots/gear-hud/combo.webp",
        caption: "Combo counter",
        alt: "A big combo counter reading 18 on the left, with 4120 damage under it, while Ninja and Cowboy trade hits.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "slash",
        src: "/shots/gear-hud/slash.webp",
        caption: "Round win",
        alt: "SLASH! in slanted pixel letters splashed with pink paint, next to a red line and the words Player 1 Win running down the side.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "select-strive",
        src: "/shots/gear-hud/select-strive.webp",
        caption: "Character select · Strive",
        alt: "The Strive-style character select, with Ninja and Cowboy on either side, the match rules open between them and a row of fighters below.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "select-ultimax",
        src: "/shots/gear-hud/select-ultimax.webp",
        caption: "Character select · Ultimax",
        alt: "The Ultimax-style character select, with a slanted red strip of portraits between Ninja at the top left and Cowboy at the bottom right, over red shapes and white paint.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
    ],
    body: [
      {
        heading: "What it changes",
        body: [
          "I wanted a Guilty Gear Strive-inspired HUD for YOMI Hustle that still fit the game's pixel art. It only changes how things look, so it's safe for online matches and replays.",
        ],
        list: [
          {
            lead: "Match HUD",
            text: "new health bars, portraits, clock and Tension bars",
          },
          {
            lead: "LETHAL! warning",
            text: "flashes on the health bar when the move preview ends in a KO, and the preview shows the damage",
          },
          {
            lead: "Two looks",
            text: "the game's pixel style or Strive's font and art. Switch everything at once or mix them",
          },
          {
            lead: "Callouts",
            text: "PUNISH, REVERSAL, whiffs, parries and more pop up at the side",
          },
          {
            lead: "Character select",
            text: "Strive, Strive (Alt), GGXX Wheel, Xrd Rev 2 or Ultimax",
          },
          {
            lead: "Big moments",
            text: "Versus, DUEL 1, LET'S ROCK!, SLASH! and a COUNTER! that grows with the hit",
          },
          {
            lead: "Announcer",
            text: "voices the big moments in the Strive look, on the Workshop version",
          },
          {
            lead: "Replays",
            text: "zoom in and freeze on big counters, with a full, short or no intro",
          },
          {
            lead: "Menus",
            text: "pause, replay, post-match and chat all match",
          },
        ],
      },
      {
        heading: "Compatibility and options",
        body: [
          "Works with Your Only Select, Character Codex, Quality Of Life, Ranked Utilities, Lethal Indicator and modded fighters with custom HUDs, and you can pick which fighters keep their own health bar. You can turn each part on or off in Mod Options.",
        ],
      },
    ],
  },
  {
    slug: "your-only-select",
    kind: "mod",
    unlisted: true,
    short: "A character select screen that shows off the fighter art.",
    title: "Your Only Select",
    tagline:
      "I moved the roster to the middle of the character select screen in Your Only Move Is HUSTLE so you can see both fighters' art.",
    year: 2026,
    role: "Solo",
    status: "Released",
    stack: ["Godot", "GDScript", "Steam Workshop"],
    links: {
      live: "https://steamcommunity.com/sharedfiles/filedetails/?id=3857049783",
      liveLabel: "Get it on the Workshop",
    },
    cover: {
      src: "/work/yomi-mods.webp",
      alt: "Your Only Select on the character select screen: Mutant's art fills the left side and Wizard's the right, each named in large pixel letters underneath, with the roster in a narrow column between them below the match settings.",
      width: 1600,
      height: 900,
    },
    shots: [
      {
        id: "cover",
        src: "/work/yomi-mods.webp",
        caption: "Your Only Select",
        alt: "Your Only Select on the character select screen: Mutant's art fills the left side and Wizard's the right, each named in large pixel letters underneath, with the roster in a narrow column between them below the match settings.",
        width: 1600,
        height: 900,
        originalOnly: true,
      },
      {
        id: "after",
        src: "/shots/your-only-select/after.webp",
        caption: "With custom characters",
        alt: "Character select with the mod on: Ninja and Wizard fill the two sides, with the roster in a narrow column between them.",
        width: 1280,
        height: 720,
        originalOnly: true,
      },
      {
        id: "before",
        src: "/shots/your-only-select/before.webp",
        caption: "The original screen",
        alt: "The game's own character select for comparison: the roster is one wide strip that runs across both characters' art.",
        width: 1280,
        height: 720,
        originalOnly: true,
      },
    ],
    body: [
      {
        heading: "What changed",
        body: [
          "I love the new character art banners, but I hated how much of them the character select screen covered up. It only runs on your side, so your opponent doesn't need it to play online.",
        ],
        list: [
          {
            lead: "Roster",
            text: "sits in a column in the middle, and search still works",
          },
          {
            lead: "Favorites",
            text: "right-click a character to pin it to the top",
          },
          {
            lead: "More room",
            text: "collapse the match rules to see twice as many rows",
          },
          {
            lead: "Names",
            text: "your pick slides in under its art in your player color",
          },
          {
            lead: "Undo",
            text: "in local matches, click a fighter's side to pick again",
          },
          {
            lead: "Options",
            text: "set the columns, portrait opacity and framing in Mod Options",
          },
        ],
      },
      {
        heading: "For character mod authors",
        body: [
          "If you make character mods, you can ship your own wordmark and roster portrait by dropping PNGs next to your scene file. If you don't, the mod uses the fighter's name and their normal portrait.",
        ],
      },
    ],
  },
];

export const unlistedProjects = allUnlistedProjects.sort(
  (a, b) => b.year - a.year,
);

export function getUnlistedProject(slug: string): Project | undefined {
  return unlistedProjects.find((p) => p.slug === slug);
}

export function adjacentUnlistedProjects(slug: string) {
  const i = unlistedProjects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? unlistedProjects[i - 1] : null,
    next:
      i >= 0 && i < unlistedProjects.length - 1
        ? unlistedProjects[i + 1]
        : null,
  };
}
