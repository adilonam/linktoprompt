import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { getAllPosts } from "@/lib/blog";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import { absoluteUrl, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog: Website to Prompt & Full-Page Screenshot Guides",
  description:
    "Browse LinkToPrompt guides: turn any public URL into an AI prompt and optional full-page screenshot—rebuilds, design systems, reverse engineering, Cursor, Copilot, v0, Lovable, and Bolt.",
  alternates: { canonical: absoluteUrl("/blog") },
  openGraph: {
    title: "Blog: Website to Prompt & Full-Page Screenshot Guides",
    description:
      "Browse LinkToPrompt guides: turn any public URL into an AI prompt and optional full-page screenshot—rebuilds, design systems, reverse engineering, Cursor, Copilot, v0, Lovable, and Bolt.",
    url: absoluteUrl("/blog"),
    type: "website",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
    ],
  };

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "LinkToPrompt Blog",
    description:
      "Guides on URL-to-prompt workflows and full-page screenshots for ChatGPT, Claude, Cursor, and AI app builders.",
    url: absoluteUrl("/blog"),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/blog/${post.slug}`),
        name: post.title,
      })),
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <JsonLd data={breadcrumbs} />
      <JsonLd data={collectionLd} />
      <nav className="text-sm text-navy/55" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-navy/80">Blog</span>
      </nav>
      <div className="mt-6 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">Blog</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
          Guides for website-to-prompt workflows
        </h1>
        <p className="mt-4 text-lg text-navy/70">
          Practical articles on AI prompts and full-page screenshots—rebuilds,
          design systems, reverse engineering, page context, and coding tools
          like Cursor, GitHub Copilot, Lovable, Bolt, and v0. Start from{" "}
          <Link href="/#tool" className="font-semibold text-brand hover:underline">
            the homepage tool
          </Link>
          , read{" "}
          <Link
            href="/how-it-works"
            className="font-semibold text-brand hover:underline"
          >
            how it works
          </Link>
          , or subscribe via{" "}
          <Link
            href="/blog/rss.xml"
            className="font-semibold text-brand hover:underline"
          >
            RSS
          </Link>
          .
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
