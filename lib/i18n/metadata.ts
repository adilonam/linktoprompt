import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import { absoluteUrl } from "@/lib/utils";
import {
  DEFAULT_LOCALE,
  languageAlternates,
  localePath,
  LOCALE_OG,
  type Locale,
} from "./locales";
import type { Dictionary } from "./types";

export function buildPageMetadata(options: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: string[];
  openGraphType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Force omitting the root title.template (avoids doubled / overlong document titles). */
  absoluteTitle?: boolean;
}): Metadata {
  const barePath = options.path ?? "/";
  const localizedPath = localePath(options.locale, barePath);
  const canonical = absoluteUrl(localizedPath);
  const languages = languageAlternates(barePath);
  const absoluteLanguages: Record<string, string> = {};
  for (const [key, path] of Object.entries(languages)) {
    absoluteLanguages[key] = absoluteUrl(path);
  }

  // Root layout uses title.template ≈ " | LinkToPrompt — …" (~35–45 chars depending on locale).
  // Long page titles that already include a pipe/brand clause become 90+ character SERP titles.
  const useAbsoluteTitle =
    options.absoluteTitle === true ||
    options.title.includes(" | ") ||
    options.title.length > 40;

  return {
    metadataBase: new URL(SITE_URL),
    title: useAbsoluteTitle
      ? { absolute: options.title }
      : options.title,
    description: options.description,
    keywords: options.keywords,
    alternates: {
      canonical,
      languages: absoluteLanguages,
    },
    openGraph: {
      type: options.openGraphType ?? "website",
      locale: LOCALE_OG[options.locale],
      url: canonical,
      siteName: SITE_NAME,
      title: options.title,
      description: options.description,
      ...(options.publishedTime
        ? { publishedTime: options.publishedTime }
        : {}),
      ...(options.modifiedTime
        ? { modifiedTime: options.modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
    },
  };
}

export function rootMetadataFromDictionary(
  locale: Locale,
  dict: Dictionary,
): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dict.meta.title,
      template: dict.meta.titleTemplate,
    },
    description: dict.meta.description,
    applicationName: SITE_NAME,
    keywords: dict.meta.keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    alternates: {
      canonical: absoluteUrl(localePath(locale, "/")),
      languages: Object.fromEntries(
        Object.entries(languageAlternates("/")).map(([k, v]) => [
          k,
          absoluteUrl(v),
        ]),
      ),
    },
    openGraph: {
      type: "website",
      locale: LOCALE_OG[locale],
      url: absoluteUrl(localePath(locale, "/")),
      siteName: SITE_NAME,
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: [{ url: "/favicon.png", type: "image/png" }],
      apple: [{ url: "/logo.png" }],
    },
  };
}

export { DEFAULT_LOCALE };
