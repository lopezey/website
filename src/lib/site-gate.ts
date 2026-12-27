export const SITE_ACCESS_KEY = "lopezey:site-nav";
export const OPEN_MODS_KEY = "lopezey:open-mods";

const PUBLIC_STATIC_PATHS = new Set(["/", "/work", "/art", "/photos"]);

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export function hasSameOriginReferrer(
  referrer: string,
  origin: string,
): boolean {
  if (!referrer || !origin) return false;
  try {
    return new URL(referrer).origin === origin;
  } catch {
    return false;
  }
}

export function canAccessUnlisted(input: {
  storageValue: string | null;
  referrer: string;
  origin: string;
}): boolean {
  return (
    input.storageValue === "1" ||
    hasSameOriginReferrer(input.referrer, input.origin)
  );
}

export function isPublicSitePath(
  pathname: string,
  publicProjectSlugs: readonly string[],
): boolean {
  const normalized = normalizePath(pathname);
  if (PUBLIC_STATIC_PATHS.has(normalized)) return true;

  if (normalized.startsWith("/work/")) {
    const slug = normalized.slice("/work/".length);
    return publicProjectSlugs.includes(slug);
  }

  return false;
}

export function readSiteAccess(): string | null {
  try {
    return window.sessionStorage.getItem(SITE_ACCESS_KEY);
  } catch {
    return null;
  }
}

export function markSiteAccess(): void {
  try {
    window.sessionStorage.setItem(SITE_ACCESS_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}

export function setOpenModsIntent(): void {
  try {
    window.sessionStorage.setItem(OPEN_MODS_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}

export function consumeOpenModsIntent(): boolean {
  try {
    const value = window.sessionStorage.getItem(OPEN_MODS_KEY);
    if (value !== null) {
      window.sessionStorage.removeItem(OPEN_MODS_KEY);
    }
    return value === "1";
  } catch {
    return false;
  }
}
