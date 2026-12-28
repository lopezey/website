import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

// Check the exported HTML that search engines and visitors actually receive.
// Run after `npm run build`; no browser or extra packages are required.
const root = resolve("out");
const failures = [];
const read = (file) => readFileSync(file, "utf8");
const decode = (text) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
const attrs = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], decode(m[2])]),
  );
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? files(join(dir, entry.name))
      : [join(dir, entry.name)],
  );
}
function check(label, fn) {
  try {
    fn();
  } catch (error) {
    failures.push(`${label}: ${error.message}`);
  }
}
const UNLISTED_SLUGS = ["gear-hud", "your-only-select"];
const REMOVED_SLUGS = ["your-only-hud", "character-preload"];
const UNLISTED_ASSETS = [
  "/work/gear-hud.webp",
  "/work/yomi-mods.webp",
  "/shots/gear-hud/*",
  "/shots/your-only-select/*",
];
const FORBIDDEN_PUBLIC_TERMS =
  /gear-hud|your-only-hud|your-only-select|character-preload|gear hud|your only hud|your only select|character preload|yomi hustle|your only move is hustle/i;
const FORBIDDEN_UNLISTED_TERMS =
  /gear hud|your only hud|your only select|character preload|yomi hustle|your only move is hustle/i;

assert.ok(existsSync(join(root, "index.html")), "Run npm run build first");
const pages = files(root).filter(
  (file) => file.endsWith(".html") && !file.includes(`${join(root, "_next")}`),
);
const canonicalUrls = [];
const unlistedUrls = [];
let links = 0;
for (const file of pages) {
  const html = read(file);
  const meta = Object.fromEntries(
    [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => {
      const a = attrs(tag);
      return [a.name || a.property, a.content];
    }),
  );
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] || "");
  const tags = [
    ...html.matchAll(/<(?:a|link|img|script|source|video)\b[^>]*>/g),
  ].map(([tag]) => ({ tag, a: attrs(tag) }));
  const canonical = tags.find(({ a }) => a.rel === "canonical")?.a.href;
  const notFound = /(?:^|[\\/])(?:404|_not-found)(?:[\\/.])/.test(file);
  const unlistedSlug = UNLISTED_SLUGS.find((slug) =>
    file.replaceAll("\\", "/").endsWith(`/work/${slug}/index.html`),
  );
  check(file, () => {
    assert.ok(title && meta.description, "Missing title or description");
    assert.ok(meta.viewport, "Missing mobile viewport");
    if (notFound) {
      assert.match(meta.robots || "", /noindex/, "404 must not be indexed");
    } else if (unlistedSlug) {
      for (const directive of ["noindex", "nofollow", "noimageindex"]) {
        assert.match(
          meta.robots || "",
          new RegExp(directive),
          `Unlisted page missing robots ${directive}`,
        );
        assert.match(
          meta.googlebot || "",
          new RegExp(directive),
          `Unlisted page missing googlebot ${directive}`,
        );
      }
      assert.equal(
        canonical,
        undefined,
        "Unlisted page must not have canonical",
      );
      assert.equal(
        meta["og:title"],
        undefined,
        "Unlisted page must not have og:title",
      );
      assert.equal(
        meta["twitter:title"],
        undefined,
        "Unlisted page must not have twitter:title",
      );
      assert.doesNotMatch(
        html,
        FORBIDDEN_UNLISTED_TERMS,
        "Unlisted page HTML must not leak mod content",
      );
      unlistedUrls.push(`https://lopezey.com/work/${unlistedSlug}/`);
    } else {
      assert.ok(canonical?.startsWith("https://"), "Missing HTTPS canonical");
      assert.equal(
        meta["og:title"],
        title,
        "Social title differs from page title",
      );
      assert.equal(
        meta["twitter:title"],
        title,
        "Twitter title differs from page title",
      );
      assert.equal(
        meta["og:description"],
        meta.description,
        "Social description differs from page description",
      );
      assert.equal(
        meta["twitter:description"],
        meta.description,
        "Twitter description differs from page description",
      );
      assert.equal(
        meta["og:url"],
        canonical,
        "Social URL differs from canonical",
      );
      assert.ok(
        meta["og:image"] && meta["twitter:image"],
        "Missing social image",
      );
      assert.doesNotMatch(
        html,
        FORBIDDEN_PUBLIC_TERMS,
        "Public page HTML must not leak unlisted mod references",
      );
      canonicalUrls.push(canonical);
    }
  });
  for (const { tag, a } of tags) {
    if (tag.startsWith("<img"))
      check(file, () =>
        assert.ok("alt" in a, "Image is missing alt attribute"),
      );
    const urls = [
      a.href,
      a.src,
      ...(a.srcSet || a.srcset || "")
        .split(",")
        .map((v) => v.trim().split(/\s+/)[0]),
    ].filter(Boolean);
    for (const value of urls) {
      if (!value.startsWith("/") || value.startsWith("//")) continue;
      links++;
      const url = new URL(value, "https://local.test");
      const path = join(root, decodeURIComponent(url.pathname));
      const target = url.pathname.endsWith("/")
        ? join(path, "index.html")
        : path;
      check(`${file} → ${value}`, () => {
        assert.ok(existsSync(target), "Broken local link or asset");
        if (url.hash && target.endsWith(".html"))
          assert.ok(
            read(target).includes(`id="${url.hash.slice(1)}"`),
            "Missing fragment target",
          );
      });
    }
  }
}
check("sitemap", () => {
  const sitemap = read(join(root, "sitemap.xml"));
  const robots = read(join(root, "robots.txt"));
  const headers = read(join(root, "_headers")).replaceAll("\r\n", "\n");
  for (const url of canonicalUrls)
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `Missing ${url}`);
  for (const url of unlistedUrls)
    assert.ok(
      !sitemap.includes(`<loc>${url}</loc>`),
      `Unlisted URL must not be in sitemap: ${url}`,
    );
  for (const slug of REMOVED_SLUGS) {
    assert.ok(
      !existsSync(join(root, "work", slug, "index.html")),
      `Removed mod page must not be exported: /work/${slug}/`,
    );
    assert.ok(
      !existsSync(join(root, "work", `${slug}.webp`)),
      `Removed mod cover must not exist: /work/${slug}.webp`,
    );
    assert.ok(
      !existsSync(join(root, "shots", slug)),
      `Removed mod shots dir must not exist: /shots/${slug}`,
    );
    assert.ok(
      !sitemap.includes(`/work/${slug}/`),
      `Removed mod URL must not be in sitemap: /work/${slug}/`,
    );
  }
  for (const slug of UNLISTED_SLUGS) {
    assert.ok(
      headers.includes(
        `/work/${slug}\n  X-Robots-Tag: noindex, nofollow, noimageindex`,
      ),
      `Missing X-Robots-Tag for /work/${slug}`,
    );
    assert.ok(
      headers.includes(
        `/work/${slug}/*\n  X-Robots-Tag: noindex, nofollow, noimageindex`,
      ),
      `Missing X-Robots-Tag for /work/${slug}/*`,
    );
    assert.ok(
      !robots.includes(`Disallow: /work/${slug}`),
      `robots.txt must not Disallow /work/${slug} so search engines can read noindex`,
    );
  }
  for (const asset of UNLISTED_ASSETS) {
    assert.ok(
      headers.includes(
        `${asset}\n  X-Robots-Tag: noindex, nofollow, noimageindex`,
      ),
      `Missing X-Robots-Tag for ${asset}`,
    );
  }
  assert.ok(
    robots.includes("sitemap.xml"),
    "robots.txt must advertise sitemap",
  );
});
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Passed: ${pages.length} exported pages, metadata, image alt attributes, ${links} local links/assets, sitemap and robots.txt.`,
  );
}
