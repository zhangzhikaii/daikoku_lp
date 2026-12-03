import {
  defaultLocale,
  locales,
  untranslatedPaths,
  type Locale,
} from "./config";

/** localStorage key for the language the visitor picked in the switcher. */
export const LOCALE_STORAGE_KEY = "preferred-locale";

export function savePreferredLocale(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies): just skip.
  }
}

/**
 * Inline script for default-locale pages. GitHub Pages can't redirect on the
 * server, so this runs in <head> before the page paints:
 *
 * 1. Only runs on default-locale (English) pages; links to /es/ are never changed.
 * 2. A language picked in the switcher always wins.
 * 3. Otherwise, redirects only if the browser's first language is supported
 *    (e.g. es, es-MX, es-AR). Anything else stays in English.
 *
 * Untranslated pages (e.g. the commerce disclosure) are never redirected.
 */
export function detectLocaleScript(): string {
  const config = JSON.stringify({
    key: LOCALE_STORAGE_KEY,
    targets: locales.filter((l) => l !== defaultLocale),
    skip: untranslatedPaths,
  });

  return `(function (c) {
  try {
    var path = location.pathname;
    if (c.skip.some(function (p) { return path.indexOf(p) === 0; })) return;
    var locale = localStorage.getItem(c.key);
    if (!locale) {
      var lang = (navigator.languages && navigator.languages[0]) || navigator.language || "";
      locale = lang.toLowerCase().split("-")[0];
    }
    if (c.targets.indexOf(locale) === -1) return;
    location.replace("/" + locale + path + location.search + location.hash);
  } catch (e) {}
})(${config});`;
}
