import Link from "next/link";
import type { ComponentProps } from "react";
import { localePath, type Locale } from "@/lib/i18n/locales";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  locale: Locale;
  href: string;
};

/** Locale-aware Link. Pass paths without locale prefix (e.g. `/blog`, `/#tool`). */
export function LocaleLink({ locale, href, ...rest }: Props) {
  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const pathOnly = hashIndex >= 0 ? href.slice(0, hashIndex) : href;

  let localized: string;
  if (!pathOnly || pathOnly === "/") {
    localized = localePath(locale, "/");
  } else if (
    pathOnly.startsWith("/api/") ||
    pathOnly.startsWith("http") ||
    pathOnly === "/blog/rss.xml" ||
    pathOnly === "/sitemap.xml" ||
    pathOnly === "/robots.txt" ||
    pathOnly === "/llms.txt"
  ) {
    localized = pathOnly;
  } else {
    localized = localePath(locale, pathOnly);
  }

  return <Link href={`${localized}${hash}`} {...rest} />;
}
