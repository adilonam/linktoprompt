import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/config";
import {
  languageAlternates,
  localePath,
  LOCALES,
} from "@/lib/i18n/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPost =
    posts[0]?.updatedAt || posts[0]?.publishedAt || "2026-12-04";
  // Blog URLs come from getAllPosts() (every registered post × LOCALES).
  // Keep this in sync with RSS (app/blog/rss.xml) and public/llms.txt.
  const sitePagesUpdated = "2026-12-31";

  const staticBare = [
    "/",
    "/how-it-works",
    "/faq",
    "/about",
    "/privacy",
    "/terms",
    "/blog",
  ] as const;

  const staticRoutes: MetadataRoute.Sitemap = [];

  for (const bare of staticBare) {
    const isHome = bare === "/";
    const isBlog = bare === "/blog";
    for (const locale of LOCALES) {
      const languages = languageAlternates(bare);
      const absoluteLanguages: Record<string, string> = {};
      for (const [key, path] of Object.entries(languages)) {
        absoluteLanguages[key] = `${SITE_URL}${path}`;
      }
      staticRoutes.push({
        url: `${SITE_URL}${localePath(locale, bare)}`,
        lastModified: new Date(
          isHome || isBlog ? latestPost : sitePagesUpdated,
        ),
        changeFrequency: isHome || isBlog ? "weekly" : bare === "/privacy" || bare === "/terms" ? "yearly" : "monthly",
        priority: isHome ? 1 : isBlog ? 0.9 : bare === "/how-it-works" || bare === "/faq" ? 0.8 : 0.6,
        alternates: { languages: absoluteLanguages },
      });
    }
  }

  const blogRoutes: MetadataRoute.Sitemap = [];
  for (const post of posts) {
    const bare = `/blog/${post.slug}`;
    const languages = languageAlternates(bare);
    const absoluteLanguages: Record<string, string> = {};
    for (const [key, path] of Object.entries(languages)) {
      absoluteLanguages[key] = `${SITE_URL}${path}`;
    }
    for (const locale of LOCALES) {
      blogRoutes.push({
        url: `${SITE_URL}${localePath(locale, bare)}`,
        lastModified: new Date(post.updatedAt || post.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: absoluteLanguages },
      });
    }
  }

  return [...staticRoutes, ...blogRoutes];
}
