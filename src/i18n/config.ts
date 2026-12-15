export type Locale = "te" | "en";

export const DEFAULT_LOCALE: Locale = "te";
export const LOCALES: Locale[] = ["te", "en"];
export const LOCALE_STORAGE_KEY = "smvlks_locale";

export function getLocaleFromPath(pathname: string | null | undefined): Locale {
  if (!pathname) return DEFAULT_LOCALE;
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return "en";
  }
  return "te";
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/en" || pathname === "/en/") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname || "/";
}

export function localizePath(href: string, locale: Locale): string {
  if (!href.startsWith("/")) return href;
  const clean = stripLocalePrefix(href);
  if (locale === "te") return clean;
  return clean === "/" ? "/en" : `/en${clean}`;
}

export function switchLocalePath(
  pathname: string | null | undefined,
  targetLocale: Locale
): string {
  const clean = stripLocalePrefix(pathname || "/");
  return localizePath(clean, targetLocale);
}
