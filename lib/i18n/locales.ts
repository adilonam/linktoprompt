export const LOCALES = [
  "en",
  "es",
  "de",
  "ja",
  "fr",
  "pt",
  "ru",
  "it",
  "zh",
  "nl",
  "ar",
  "hi",
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Native language names for the switcher */
export const LOCALE_NATIVE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  ja: "日本語",
  fr: "Français",
  pt: "Português",
  ru: "Русский",
  it: "Italiano",
  zh: "中文",
  nl: "Nederlands",
  ar: "العربية",
  hi: "हिन्दी",
};

export const LOCALE_OG: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  de: "de_DE",
  ja: "ja_JP",
  fr: "fr_FR",
  pt: "pt_BR",
  ru: "ru_RU",
  it: "it_IT",
  zh: "zh_CN",
  nl: "nl_NL",
  ar: "ar_SA",
  hi: "hi_IN",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isRtlLocale(locale: Locale): boolean {
  return locale === "ar";
}

/** Prefix a site path with the locale (path should start with /). */
export function localePath(locale: Locale, path = "/"): string {
  const normalized =
    !path || path === "/"
      ? ""
      : path.startsWith("/")
        ? path
        : `/${path}`;
  return `/${locale}${normalized}`;
}

/** Strip a leading /{locale} from a pathname; returns path starting with /. */
export function stripLocaleFromPathname(pathname: string): string {
  const segments = pathname.split("/");
  // ["", "en", "blog", ...]
  if (segments.length >= 2 && isLocale(segments[1])) {
    const rest = segments.slice(2).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname || "/";
}

/** Swap locale in a pathname that may already be prefixed. */
export function swapLocaleInPathname(pathname: string, nextLocale: Locale): string {
  const bare = stripLocaleFromPathname(pathname);
  return localePath(nextLocale, bare === "/" ? "/" : bare);
}

export function languageAlternates(
  path = "/",
): Record<string, string> {
  const bare = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[locale] = localePath(locale, bare);
  }
  languages["x-default"] = localePath(DEFAULT_LOCALE, bare);
  return languages;
}
