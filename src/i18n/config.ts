export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

/** The default locale is served without a URL prefix (`/`), others under `/<locale>/`. */
export const defaultLocale: Locale = "en";

/** Short labels shown in the language switcher. */
export const localeLabels: Record<Locale, string> = {
  en: "EN",
  es: "ES",
};

/** BCP 47 tags used for number formatting. es-419 = Latin American Spanish (¥10,800). */
export const localeTags: Record<Locale, string> = {
  en: "en-US",
  es: "es-419",
};

/** Pages that only exist in the default locale (e.g. legal text). */
export const untranslatedPaths = ["/commerce-disclosure"];

const isUntranslated = (path: string) =>
  untranslatedPaths.some((p) => path.startsWith(p));

/**
 * Builds a locale-aware href from a default-locale path.
 * localePath("es", "/#about") -> "/es/#about"
 * localePath("en", "/#about") -> "/#about"
 */
export function localePath(locale: Locale, path: string = "/"): string {
  if (locale === defaultLocale || isUntranslated(path)) return path;
  return `/${locale}${path}`;
}

export function getLocaleFromPathname(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return (locales as readonly string[]).includes(first) &&
    first !== defaultLocale
    ? (first as Locale)
    : defaultLocale;
}

/** Removes the locale prefix and the trailing slash: "/es/activity/x/" -> "/activity/x" */
export function stripLocale(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  let path =
    locale === defaultLocale ? pathname : pathname.slice(locale.length + 1);
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path || "/";
}

/** The same page in another locale, or null if the page isn't translated. */
export function switchLocalePath(
  pathname: string,
  target: Locale,
): string | null {
  const path = stripLocale(pathname);
  if (isUntranslated(path)) return null;
  return localePath(target, path === "/" ? "/" : `${path}/`);
}
