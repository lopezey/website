export const site = {
  name: "lopezey",
  /**
   * `role` is metadata: it ends up in the page title and every shared link,
   * so it leads with the engineering. The hero says something else (see
   * `eyebrow`), because a visitor already has the whole page in front of them.
   */
  role: "Software engineer, games, AI and web",
  description: "lopezey webzone",

  /** The home page opens with the name and this short bio. */
  headline: "Eder",

  /**
   * Paragraphs of the bio. A string is plain text, `em` is the italic lead,
   * and `href` makes a link (external when it starts with http).
   */
  bio: [
    [
      { em: "I make games" },
      " in Godot and other stuff in TypeScript, like ",
      { text: "AsaBot", href: "/work/asabot/" },
      ", an AI for Discord that runs on my own hardware. I publish my games as ",
      { text: "Citradox", href: "https://citradox.com/" },
      ".",
    ],
  ],

  about: [
    "I'm Eder. I make games, websites, mods and a Discord bot. My game Cribbage! is out on Steam. It's an online card game for up to four players that I built in Godot and released under Citradox, which is currently just me.",
    "Right now I'm working on Folly, a strategy game where you can lead a single fight or zoom out and run the whole war, and on AsaBot, an AI for Discord that runs on my own hardware. I've also been making mods for Your Only Move Is HUSTLE.",
    "On the web side I usually work in TypeScript and Next.js. I've built sites on my own and worked on team projects where I did the UI and some of the server code.",
    "I also draw, mostly characters, and take photos, usually close to home. Other than that I go to the gym, climb and fish.",
  ],

  email: "hello@lopezey.com",
  links: {
    citradox: "https://citradox.com/",
    github: "https://github.com/lopezey",
    itch: "https://citradox.itch.io/",
  },
  url: "https://lopezey.com",
} as const;
