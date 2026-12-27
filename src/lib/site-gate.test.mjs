import assert from "node:assert/strict";
import test from "node:test";
import {
  canAccessUnlisted,
  hasSameOriginReferrer,
  isPublicSitePath,
} from "./site-gate.ts";

const PUBLIC_SLUGS = ["cribbage", "folly", "asabot", "grim-lucius"];

test("hasSameOriginReferrer accepts only matching origins", () => {
  assert.equal(
    hasSameOriginReferrer("https://lopezey.com/work/", "https://lopezey.com"),
    true,
  );
  assert.equal(
    hasSameOriginReferrer("https://www.google.com/", "https://lopezey.com"),
    false,
  );
  assert.equal(hasSameOriginReferrer("", "https://lopezey.com"), false);
  assert.equal(
    hasSameOriginReferrer("not-a-url", "https://lopezey.com"),
    false,
  );
  assert.equal(
    hasSameOriginReferrer("http://lopezey.com/work/", "https://lopezey.com"),
    false,
  );
  assert.equal(
    hasSameOriginReferrer("https://lopezey.com:8080/", "https://lopezey.com"),
    false,
  );
  assert.equal(
    hasSameOriginReferrer(
      "https://sub.lopezey.com/work/",
      "https://lopezey.com",
    ),
    false,
  );
});

test("canAccessUnlisted allows storage flag or same-origin referrer", () => {
  assert.equal(
    canAccessUnlisted({
      storageValue: "1",
      referrer: "",
      origin: "https://lopezey.com",
    }),
    true,
  );
  assert.equal(
    canAccessUnlisted({
      storageValue: null,
      referrer: "https://lopezey.com/work/",
      origin: "https://lopezey.com",
    }),
    true,
  );
  assert.equal(
    canAccessUnlisted({
      storageValue: null,
      referrer: "https://www.google.com/",
      origin: "https://lopezey.com",
    }),
    false,
  );
  assert.equal(
    canAccessUnlisted({
      storageValue: null,
      referrer: "",
      origin: "https://lopezey.com",
    }),
    false,
  );
});

test("isPublicSitePath allows public routes and rejects unlisted mod routes", () => {
  assert.equal(isPublicSitePath("/", PUBLIC_SLUGS), true);
  assert.equal(isPublicSitePath("/work/", PUBLIC_SLUGS), true);
  assert.equal(isPublicSitePath("/work", PUBLIC_SLUGS), true);
  assert.equal(isPublicSitePath("/art/", PUBLIC_SLUGS), true);
  assert.equal(isPublicSitePath("/photos/", PUBLIC_SLUGS), true);
  assert.equal(isPublicSitePath("/work/cribbage/", PUBLIC_SLUGS), true);
  assert.equal(isPublicSitePath("/work/asabot", PUBLIC_SLUGS), true);

  assert.equal(isPublicSitePath("/work/gear-hud/", PUBLIC_SLUGS), false);
  assert.equal(isPublicSitePath("/work/gear-hud", PUBLIC_SLUGS), false);
  assert.equal(isPublicSitePath("/work/your-only-hud/", PUBLIC_SLUGS), false);
  assert.equal(isPublicSitePath("/work/yomi-mods/", PUBLIC_SLUGS), false);
});
