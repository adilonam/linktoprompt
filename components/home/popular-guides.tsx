import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

/** Prioritize guides that need crawl discovery, then fill with newest remaining. */
const FEATURED_SLUGS = [
  "clone-website-with-github-copilot",
  "clone-website-with-windsurf-replit-agent",
  "full-page-website-screenshot-free",
  "prompt-engineering-ai-coding-tools",
  "web-app-clone-prompt-template",
  "clone-website-with-claude-code",
] as const;

export function PopularGuidesSection() {
  const featured = FEATURED_SLUGS.map((slug) => getPostBySlug(slug)).filter(
    (post): post is NonNullable<typeof post> => Boolean(post),
  );
  const featuredSlugs = new Set(featured.map((p) => p.slug));
  const extras = getAllPosts().filter((p) => !featuredSlugs.has(p.slug));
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
              Popular guides
            </p>
            <h2
              id="guides-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl"
            >
              Learn website-to-prompt workflows
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
          >
            View all posts
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-blue-100 bg-soft-blue/30 p-5 transition hover:border-brand/30 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <p className="text-xs font-medium text-navy/50">
                  {formatDate(post.publishedAt)} · {post.readingTime}
                </p>
                <h3 className="mt-2 text-lg font-bold text-navy group-hover:text-brand">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/65">
                  {post.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
