export const LOCALES = ["en", "bn"];
export const DEFAULT_LOCALE = "en";

export function isLocale(value) {
  return LOCALES.includes(value);
}

/** Pick the active language from a `{ en, bn }` content field. Plain strings pass through. */
export function t(field, lang) {
  if (field == null) return "";
  if (typeof field !== "object" || Array.isArray(field)) return field;
  return field[lang] ?? field.en ?? "";
}

/** Build an internal URL for a language. English has no prefix. */
export function localePath(lang, path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Same page, other language. Used by the language switch. */
export function otherLocale(lang) {
  return lang === "en" ? "bn" : "en";
}

/** Strip the language prefix from a pathname: "/bn/projects/x" -> "/projects/x". */
export function stripLocale(pathname) {
  const match = pathname.match(/^\/(bn|en)(?=\/|$)/);
  if (!match) return pathname || "/";
  return pathname.slice(match[0].length) || "/";
}

/** Bangla digits for numerals shown in Bangla copy. */
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export function localDigits(value, lang) {
  const str = String(value);
  if (lang !== "bn") return str;
  return str.replace(/[0-9]/g, (d) => BN_DIGITS[d]);
}
