import type { Locale } from "./locales";
import type { Dictionary } from "./types";
import en from "./dictionaries/en";

const loaders: Record<Locale, () => Promise<{ default: Dictionary }>> = {
  en: async () => ({ default: en }),
  es: () => import("./dictionaries/es"),
  de: () => import("./dictionaries/de"),
  ja: () => import("./dictionaries/ja"),
  fr: () => import("./dictionaries/fr"),
  pt: () => import("./dictionaries/pt"),
  ru: () => import("./dictionaries/ru"),
  it: () => import("./dictionaries/it"),
  zh: () => import("./dictionaries/zh"),
  nl: () => import("./dictionaries/nl"),
  ar: () => import("./dictionaries/ar"),
  hi: () => import("./dictionaries/hi"),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const mod = await loaders[locale]();
  return mod.default;
}

export type { Dictionary };
