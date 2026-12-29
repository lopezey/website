import type { Piece } from "@/lib/wall";

/** A screenshot. Files live in public/shots/<slug>/ as lossless webp. */
export type Shot = Piece & {
  caption: string;
  /**
   * Set for a clip, whose `src` is then its first frame. Clips have no sound.
   * `small` is a lighter copy for phones.
   */
  video?: { src: string; small: string };
};

export type ProjectSection = {
  heading: string;
  body: string[];
  /** A plain line, or a few words to skim by followed by the rest. */
  list?: (string | { lead: string; text: string })[];
};

export const projectKinds = {
  game: "Games",
  tool: "Bots and tools",
  mod: "Mods",
  web: "Web and apps",
} as const;

export type ProjectKind = keyof typeof projectKinds;

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  unlisted?: boolean;
  /** One line for the home page index, where the tagline is too long. */
  short: string;
  tagline: string;
  year: number;
  role: string;
  status: string;
  stack: string[];
  links: {
    live?: string;
    liveLabel?: string;
    /** The same mod on mod.io, for players who don't use the Workshop. */
    modio?: string;
    repo?: string;
  };
  /**
   * Optional. Without one the card falls back to a typographic treatment —
   * better than a placeholder, and it means a project can ship before a
   * screenshot exists.
   */
  cover?: { src: string; alt: string; width: number; height: number };
  preview?: { src: string; label: string };
  /** Pictures for the viewer, which takes the place of the cover on the page. */
  shots?: Shot[];
  body: ProjectSection[];
};

/** Covers live in public/work/ as webp. */
const allProjects: Project[] = [
  {
    slug: "cribbage",
    kind: "game",
    short: "Online Cribbage for up to four players, out on Steam.",
    title: "Cribbage!",
    tagline:
      "The classic card game, against the computer or online with up to four people. It's free on Steam.",
    year: 2026,
    role: "Solo: design, gameplay, networking, server, UI",
    status: "Released",
    stack: ["Godot", "GDScript", "TypeScript", "Cloudflare Workers", "Steam"],
    links: {
      live: "https://store.steampowered.com/app/4984120/",
      liveLabel: "Get it on Steam",
    },
    cover: {
      src: "/work/cribbage.webp",
      alt: "The Cribbage! store art: the pixel wordmark on torn paper, with four colored pegs and a hand of cards behind it.",
      width: 920,
      height: 430,
    },
    shots: [
      {
        id: "trailer",
        src: "/shots/cribbage/trailer.webp",
        video: {
          src: "/shots/cribbage/trailer.mp4",
          small: "/shots/cribbage/trailer.mp4",
        },
        caption: "The trailer",
        alt: "A silent 48-second trailer for Cribbage! with hands being played, counted and stolen with Muggins, on several different tables.",
        width: 1280,
        height: 720,
      },
      {
        id: "play",
        src: "/shots/cribbage/play.webp",
        caption: "Pegging",
        alt: "A two-player game of Cribbage! on green felt. A run of three has just scored five points, and two peg tracks stand on the right.",
        width: 1920,
        height: 1080,
      },
      {
        id: "count",
        src: "/shots/cribbage/count.webp",
        caption: "Counting your own hand",
        alt: "Counting a hand by hand: two raised cards that make fifteen, colored strips under the cards already used, and a Count it button.",
        width: 1920,
        height: 1080,
      },
      {
        id: "muggins",
        src: "/shots/cribbage/muggins.webp",
        caption: "Muggins",
        alt: "The computer has counted its hand, and the player can choose between a Looks right button and a red Muggins button.",
        width: 1920,
        height: 1080,
      },
      {
        id: "four-players",
        src: "/shots/cribbage/four-players.webp",
        caption: "Four players",
        alt: "A four-player game with three opponents along the top, one of them saying Nice hand, and four peg tracks on the right.",
        width: 1920,
        height: 1080,
      },
      {
        id: "midnight",
        src: "/shots/cribbage/midnight.webp",
        caption: "Midnight table",
        alt: "A game on a dark purple table that looks like clouds, with a curved pegging board.",
        width: 1920,
        height: 1080,
      },
      {
        id: "win",
        src: "/shots/cribbage/win.webp",
        caption: "You win",
        alt: "You win in big letters on torn yellow paper, 121 to 104, with confetti falling.",
        width: 1920,
        height: 1080,
      },
    ],
    body: [
      {
        heading: "Why Cribbage is weird",
        body: [
          "Cribbage is awkward to turn into a video game. Everyone puts cards into a shared crib before the hand starts, then there's pegging, where the running count matters, and then scoring, where the same cards count in a completely different way.",
          "Online play made it a lot harder. With up to four players, everyone's game has to agree on which phase it's in, whose turn it is, what each player can see, and what happens when somebody drags a card where it shouldn't go.",
        ],
      },
      {
        heading: "The server",
        body: [
          "Online play needed something to match people up and keep track of ratings. So I wrote a small server in TypeScript that runs on Cloudflare.",
        ],
        list: [
          {
            lead: "Matchmaking",
            text: "pairs up people who are looking for a game, and ranked looks for someone close to your rating",
          },
          {
            lead: "Ratings",
            text: "after a ranked game, both sides have to report the same winner, so nobody can just claim a win",
          },
          {
            lead: "Rooms",
            text: "hosts the online rooms you make or join, and passes the moves between everyone in them",
          },
        ],
      },
      {
        heading: "What's in it",
        body: ["It runs on Windows, macOS, Linux and SteamOS."],
        list: [
          "Four levels of computer player",
          "Casual and ranked matches, or a room for you and up to three friends",
          "Three ways to count: the game does it, you do it, or you play with Muggins",
          "A tutorial that goes through a full hand with you",
          "Card backs, tables and pegs you unlock by playing",
        ],
      },
      {
        heading: "The December update",
        body: [
          "In December 2026 I put out the first big update. I redid the menus, the table and the card animations. You can also count your own hands now.",
          "Counting for yourself means you can miss points, and with Muggins on, the other player can take the ones you miss.",
        ],
      },
    ],
  },
  {
    slug: "folly",
    kind: "game",
    short:
      "A strategy game where you can zoom from one fight out to the whole war.",
    title: "Folly",
    tagline:
      "A real-time strategy game inspired by LEGO Battles and OpenFront. You can lead your troops up close or play from a map of the whole war.",
    year: 2026,
    role: "Solo",
    status: "In progress",
    stack: ["Godot", "GDScript", "Python"],
    links: {},
    cover: {
      src: "/work/folly.webp",
      alt: "A human town in Folly: a gray stone castle with red roofs beside the sea, with windmills, wheat fields, autumn trees and a gold mine.",
      width: 1280,
      height: 720,
    },
    shots: [
      {
        id: "clip",
        src: "/shots/folly/clip.webp",
        video: {
          src: "/shots/folly/clip.mp4",
          small: "/shots/folly/clip-720.mp4",
        },
        caption: "Ten seconds of Folly",
        alt: "A silent ten-second clip: a human town, a Goblin town, then humans fighting the Undead beside a gold mine as the camera pulls out to a map of the whole war.",
        width: 1920,
        height: 1080,
      },
      {
        id: "town",
        src: "/shots/folly/town.webp",
        caption: "A human town",
        alt: "A human town by the sea: a gray stone castle with red roofs, windmills, wheat fields, autumn trees and a gold mine.",
        width: 1920,
        height: 1080,
      },
      {
        id: "battle",
        src: "/shots/folly/battle.webp",
        caption: "Humans against the Undead",
        alt: "Knights, foot soldiers, archers and a rhino in a red saddlecloth clash with zombies, skeletons and bone siege engines beside a gold mine.",
        width: 1920,
        height: 1080,
      },
      {
        id: "war-map",
        src: "/shots/folly/war-map.webp",
        caption: "The same war, zoomed out",
        alt: "The war map, a painted sheet on a wooden table: blue, pink, yellow, orange, purple and red realms with villages between them and crossed swords over every battle.",
        width: 1920,
        height: 1080,
      },
    ],
    body: [
      {
        heading: "Zooming in and out",
        body: [
          "Up close, Folly is about building a town, training troops and leading them yourself. Zoom out and the same match turns into a map of borders, with every soldier still on it. You can give orders and place buildings from either view.",
          "In Conquest, land changes hands when soldiers march in and take it. You win by holding most of the map or by being the last realm standing.",
        ],
      },
      {
        heading: "Three races",
        body: [
          "Each one has its own buildings, troops, siege weapon and hero.",
        ],
        list: [
          {
            lead: "Humans",
            text: "knights, archers and a trebuchet",
          },
          {
            lead: "Undead",
            text: "zombies, ghouls and skeletons, raised with souls",
          },
          {
            lead: "Goblins",
            text: "mushroom farms and a lot of bombs",
          },
        ],
      },
      {
        heading: "The pixel art",
        body: [
          "The buildings and troops start out as 3D models that get rendered down to pixel art. That keeps the lighting the same on everything, and lets buildings go up in stages and show damage.",
        ],
      },
      {
        heading: "How far along it is",
        body: [
          "Folly started as a small prototype that I'd put down. I came back to it and rebuilt most of it. It has a short campaign, skirmishes and Conquest now, and I'm still working on it.",
        ],
      },
    ],
  },
  {
    slug: "asabot",
    kind: "tool",
    short: "An AI for Discord that runs on my own hardware.",
    title: "AsaBot",
    tagline:
      "An AI I built for Discord. She hangs out in voice calls, answers when you tag her, and runs on my own hardware.",
    year: 2026,
    role: "Solo",
    status: "Live",
    stack: ["TypeScript", "Node.js", "Python", "Ollama", "Whisper", "Docker"],
    links: {
      repo: "https://github.com/lopezey/asabot",
    },
    cover: {
      src: "/work/asabot.webp",
      alt: "The AsaBot logo: a crocheted plushie with a black bob, a black pinafore with an orange ring and white sleeves, sitting against a pale gray wall inside a circle crop.",
      width: 800,
      height: 800,
    },
    body: [
      {
        heading: "What she does",
        body: [
          "Tag Asa in a channel, reply to her or DM her, and she remembers what you were talking about. Run /join and she'll hop into the voice call. If you talk over her, she stops and lets you finish.",
        ],
        list: [
          {
            lead: "Voice calls",
            text: "she listens, thinks of a reply and says it in her own voice",
          },
          {
            lead: "Pictures",
            text: "she can look at screenshots, and make images and memes",
          },
          {
            lead: "Looking things up",
            text: "she searches the web when a question needs current info",
          },
          {
            lead: "Fitting in",
            text: "she picks up the slang and emoji the group uses",
          },
          {
            lead: "Memory",
            text: "she remembers things between sessions, and anyone can check or clear what she knows",
          },
        ],
      },
      {
        heading: "The fun stuff",
        body: ["Some of my favorite things she can do:"],
        list: [
          {
            lead: "Asa Wrapped",
            text: "a recap of the month or year, with top talkers, signature words and a few roast awards",
          },
          {
            lead: "Who Said It?",
            text: "she quotes a real message from the server and everyone guesses who sent it",
          },
          {
            lead: "Server butler",
            text: "she watches my Unraid box, messages me when something changes, and can answer “is plex down?”",
          },
          {
            lead: "Telegram",
            text: "I can text her from my phone, and she remembers it in Discord DMs too",
          },
        ],
      },
      {
        heading: "Running her at home",
        body: [
          "The chat, speech and voice models all run locally: faster-whisper turns speech into text, Ollama writes the reply and Kokoro reads it out. On Windows a small tray app starts and stops everything, and on my Unraid server she's one Docker container.",
          "If you leave the models on auto, she picks ones that fit the machine. She can run on a GPU with 12 GB of VRAM or on a mini PC with no GPU.",
        ],
      },
    ],
  },
  {
    slug: "grim-lucius",
    kind: "web",
    short: "A site for the musician Grim Lucius.",
    title: "Grim Lucius",
    tagline:
      "A website I designed and built for the musician Grim Lucius, with his albums, videos and streaming links.",
    year: 2026,
    role: "Solo: design and build",
    status: "Live",
    // Confirmed from the live build: a single hashed bundle at
    // /assets/index-<hash>.js, which is Vite's output, on Cloudflare Pages.
    stack: ["Vite", "Cloudflare Pages"],
    links: {
      live: "https://farkel-site.pages.dev/",
      liveLabel: "Visit the site",
    },
    cover: {
      src: "/work/grim-lucius.webp",
      alt: "The Grim Lucius homepage: the name set large in a white serif over a dark illustration of a figure in a leather jacket, with a red banner across the top and buttons for Spotify and the discography.",
      width: 1600,
      height: 1000,
    },
    shots: [
      {
        id: "home",
        src: "/shots/grim-lucius/home.webp",
        caption: "Home",
        alt: "The Grim Lucius homepage: the name in a large white serif over a dark portrait, with the new album and listening buttons below.",
        width: 1600,
        height: 900,
      },
      {
        id: "discography",
        src: "/shots/grim-lucius/discography.webp",
        caption: "Discography",
        alt: "The discography section, with the newest album opened to show its cover, release date and listening links.",
        width: 1600,
        height: 900,
      },
      {
        id: "videos",
        src: "/shots/grim-lucius/videos.webp",
        caption: "Videos",
        alt: "The videos section, with a large black and white still and a play button.",
        width: 1600,
        height: 900,
      },
      {
        id: "follow",
        src: "/shots/grim-lucius/follow.webp",
        caption: "Listen and follow",
        alt: "A list of large links to Spotify, Apple Music, YouTube, Instagram, TikTok and X.",
        width: 1600,
        height: 900,
      },
    ],
    body: [
      {
        heading: "The site",
        body: [
          "I built this site for Grim Lucius around his music and artwork. I wanted people to be able to find an album and start listening in as few clicks as possible.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "It's one dark page with his latest release at the top and everything else further down.",
        ],
        list: [
          {
            lead: "Discography",
            text: "six albums that each open up to Apple Music and Spotify links",
          },
          { lead: "Videos", text: "his music videos in one section" },
          { lead: "Listening", text: "streaming links are the main buttons" },
          {
            lead: "Accessibility",
            text: "a skip link and labeled controls, so it works with just a keyboard",
          },
        ],
      },
      {
        heading: "Designing for someone else",
        body: [
          "I made most of the things on this site for myself. This one was for another artist, so it had to look like his.",
        ],
      },
    ],
  },
  {
    slug: "petchart",
    kind: "web",
    short: "A pet health records app I built with two classmates.",
    title: "PetChart",
    tagline:
      "A pet health app that keeps track of vaccinations, medications, treatments and appointments.",
    year: 2025,
    role: "Team of three: I worked on the UI and some of the server",
    status: "Coursework",
    stack: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Vercel"],
    links: {
      repo: "https://github.com/CSCI4830-UNO/PetChart",
    },
    cover: {
      src: "/work/petchart.webp",
      alt: "The PetChart dashboard: summary counts for pets, vaccinations and medications above cards for a guinea pig and a cat, each showing weight, color and current medication.",
      width: 1263,
      height: 814,
    },
    shots: [
      {
        id: "cover",
        src: "/work/petchart.webp",
        caption: "Dashboard",
        alt: "The PetChart dashboard: summary counts for pets, vaccinations and medications above cards for a guinea pig and a cat, each showing weight, color and current medication.",
        width: 1263,
        height: 814,
        originalOnly: true,
      },
      {
        id: "appointments",
        src: "/shots/petchart/appointments.webp",
        caption: "Appointments",
        alt: "The appointments page listing a checkup for the guinea pig and an annual checkup for the cat.",
        width: 1722,
        height: 1105,
      },
      {
        id: "schedule",
        src: "/shots/petchart/schedule.webp",
        caption: "Booking a visit",
        alt: "The form for booking an appointment: pet, date, time, clinic and reason, with a preview on the right.",
        width: 1889,
        height: 1197,
      },
    ],
    body: [
      {
        heading: "The project",
        body: [
          "PetChart was a class project I built with two classmates. Each pet gets its own health record, and reminders go out on a schedule, so nobody has to remember to open the app.",
        ],
      },
      {
        heading: "What we built",
        body: ["Everyone signs in with Google and sees their own pets."],
        list: [
          {
            lead: "Pet profiles",
            text: "species, breed, weight, microchip and medical history",
          },
          {
            lead: "Health records",
            text: "vaccinations, medications, and flea and tick treatments",
          },
          {
            lead: "Appointments",
            text: "book visits and see which were completed, canceled or missed",
          },
          {
            lead: "Reminders",
            text: "emails for upcoming appointments, vaccinations and treatments",
          },
        ],
      },
      {
        heading: "My part",
        body: [
          "I worked on the frontend and UI, including the dashboard, the record screens, the scheduling screens and how you get between them. A lot of it was figuring out how much to show at once so it didn't look like a medical form.",
          "I also wrote the photo uploads and the reminder emails for appointments, vaccinations and treatments.",
        ],
      },
    ],
  },
  {
    slug: "gamification",
    kind: "web",
    short: "A classroom app where finished assignments earn XP.",
    title: "Elementary Gamification App",
    tagline:
      "A classroom app that turns assignments into XP, levels and rewards, with separate student and teacher sides.",
    year: 2026,
    role: "Team of three: I worked on the UI and some of the server",
    status: "Coursework",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Flask",
      "PostgreSQL",
      "SQLAlchemy",
    ],
    links: {},
    cover: {
      src: "/work/gamification.webp",
      alt: "The student profile screen: a baseball avatar over the name Sally Smith, a level card showing level 1 with a progress bar at 90 of 100 XP, a score of 50 and a class ranking of 13, above tabs for Profile, Assignments and Rewards.",
      width: 804,
      height: 1297,
    },
    body: [
      {
        heading: "The project",
        body: [
          "This was a class project I built with two classmates to make elementary school assignments feel more like a game. Students earn XP and level up by finishing work, and save up for rewards from their teacher. Teachers approve the work before any XP is handed out.",
        ],
      },
      {
        heading: "Student and teacher screens",
        body: [
          "Students and teachers sign in to the same app, but each gets their own screens.",
        ],
        list: [
          {
            lead: "Students",
            text: "see their assignments, rewards, level, XP and class rank",
          },
          {
            lead: "Teachers",
            text: "create assignments, approve work, manage rewards and check the leaderboard",
          },
        ],
      },
      {
        heading: "My part",
        body: [
          "I worked on the frontend and UI. Most of that was deciding what students see and what teachers see.",
          "I also wrote parts of the Flask server: turning in and approving assignments, the leaderboard, and redeeming rewards.",
        ],
      },
    ],
  },
];

export const projects = allProjects.sort((a, b) => b.year - a.year);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function adjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? projects[i - 1] : null,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : null,
  };
}
