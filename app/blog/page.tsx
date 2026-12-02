import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guides on turning websites into AI prompts for ChatGPT, Claude, Cursor, v0, Lovable, and Bolt.",
  alternates: { canonical: absoluteUrl("/blog") },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">Blog</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
          Guides for website-to-prompt workflows
        </h1>
        <p className="mt-4 text-lg text-navy/70">
          Practical articles on rebuild prompts, design systems, page context, and AI coding tools.
        </p>
      </div>
      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post.slug}>
            <article className="h-full rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <p className="text-xs font-medium text-navy/50">
                {formatDate(post.publishedAt)} · {post.readingTime}
              </p>
              <h2 className="mt-2 text-xl font-bold text-navy">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">{post.description}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-block text-sm font-semibold text-brand hover:underline"
              >
                Read article
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
