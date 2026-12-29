import type { Locale } from "@/lib/i18n/locales";
import type { BlogLocaleTranslations } from "./types";
import es from "./es";
import de from "./de";
import ja from "./ja";
import fr from "./fr";
import pt from "./pt";
import ru from "./ru";
import it from "./it";
import zh from "./zh";
import nl from "./nl";
import ar from "./ar";
import hi from "./hi";

const map: Partial<Record<Locale, BlogLocaleTranslations>> = {
  es,
  de,
  ja,
  fr,
  pt,
  ru,
  it,
  zh,
  nl,
  ar,
  hi,
};

export function getBlogTranslations(locale: Locale): BlogLocaleTranslations | null {
  if (locale === "en") {
    return null;
  }
  return map[locale] ?? null;
}
