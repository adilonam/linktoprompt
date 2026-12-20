import { ArrowRight } from "lucide-react";
import { LocaleLink } from "@/components/i18n/locale-link";
import { getAllLocalizedPosts, getLocalizedPost } from "@/lib/blog/localize";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/i18n/types";
import { formatDate } from "@/lib/utils";

const FEATURED_SLUGS = [
  "clone-website-with-lovable",
  "lovable-to-nextjs-prompt",
  "clone-website-with-github-copilot",
  "prompt-engineering-ai-coding-tools",
  "clone-website-with-v0",
  "website-to-lovable-bolt-v0-prompt",
] as const;

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function PopularGuidesSection({ locale, dict }: Props) {
  const featured = FEATURED_SLUGS.map((slug) =>
    getLocalizedPost(slug, locale),
  ).filter((post): post is NonNullable<typeof post> => Boolean(post));
  const featuredSlugs = new Set(featured.map((p) => p.slug));
  const extras = getAllLocalizedPosts(locale).filter(
    (p) => !featuredSlugs.has(p.slug),
  );
  const posts = [...featured, ...extras].slice(0, 6);

  return (
    <section
      className="border-t border-blue-100 bg-white"
      aria-labelledby="guides-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">
              {dict.guidesSection.eyebrow}
            </p>
            <h2
              id="guides-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl"
            >
              {dict.guidesSection.title}
            </h2>
          </div>
          <LocaleLink
            locale={locale}
            href="/blog"
            className="inline-flex items-center gap-1 rounded text-sm font-semibold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {dict.guidesSection.viewAll}
            <ArrowRight className="h-4 w-4 flip-rtl" aria-hidden />
          </LocaleLink>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <LocaleLink
                locale={locale}
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-blue-100 bg-soft-blue/30 p-5 transition hover:border-brand/30 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <p className="text-xs font-medium text-navy/50">
                  {formatDate(post.publishedAt, locale)} · {post.readingTime}
                </p>
                <h3 className="mt-2 text-lg font-bold text-navy group-hover:text-brand">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/65">
                  {post.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  {dict.guidesSection.readGuide}
                  <ArrowRight
                    className="h-3.5 w-3.5 flip-rtl transition group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
