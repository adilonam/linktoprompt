import { BlogArticle } from "@/components/blog/blog-article";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { getLocalizedPost } from "@/lib/blog/localize";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, LOCALES, type Locale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { notFound } from "next/navigation";

/** Posts that should omit the root title.template (keep SERP titles ≤ ~60 chars). */
const SHORT_TITLE_SLUGS = new Set([
  "what-is-linktoprompt",
  "turn-website-into-ai-prompt",
  "copy-ui-section-from-website-ai",
  "screenshot-to-code-vs-url-to-prompt",
  "clone-website-with-cursor",
  "clone-web-app-ui-with-ai",
  "website-to-prompt-chatgpt-claude",
  "clone-website-with-claude-code",
  "full-page-website-screenshot-free",
  "url-to-nextjs-prompt",
  "landing-page-prompt-from-url",
  "redesign-website-with-ai-prompt",
  "clone-website-with-claude-artifacts",
  "bolt-to-nextjs-prompt",
  "clone-website-with-github-copilot",
  "lovable-to-nextjs-prompt",
  "clone-website-with-bolt",
  "website-to-lovable-bolt-v0-prompt",
  "clone-website-with-base44",
  "clone-website-with-replit-agent",
  "clone-website-with-gemini",
  "clone-website-with-lovable",
  "clone-website-with-v0",
  "clone-website-with-windsurf-replit-agent",
  "copy-website-design-system-ai",
  "rebuild-online-store-bolt-lovable",
  "reverse-engineer-website-with-ai",
  "screenshot-to-prompt-website-rebuild",
  "url-to-html-css-prompt",
  "url-to-markdown-ai-context-prompt",
  "url-to-shadcn-tailwind-prompt",
  "url-to-tailwind-react-prompt",
  "web-app-clone-prompt-template",
  "website-to-figma-prompt",
  "website-to-prd-prompt",
  "prompt-engineering-ai-coding-tools",
  "rebuild-landing-page-prompt",
]);

export function generateStaticParams() {
  const posts = getAllPosts();
  return LOCALES.flatMap((locale) =>
    posts.map((post) => ({ locale, slug: post.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const post = getLocalizedPost(slug, raw);
  if (!post) return {};

  const metadata = buildPageMetadata({
    locale: raw,
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    openGraphType: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt || post.publishedAt,
  });

  // Omit the root title.template when the post is allow-listed or the title is already long,
  // so SERP titles stay near ≤60 chars instead of appending " | LinkToPrompt — …".
  if (SHORT_TITLE_SLUGS.has(post.slug) || post.title.length > 45) {
    return { ...metadata, title: { absolute: post.title } };
  }
  return metadata;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const english = getPostBySlug(slug);
  if (!english) notFound();
  const post = getLocalizedPost(slug, locale) ?? english;
  const dict = await getDictionary(locale);
  return <BlogArticle post={post} locale={locale} dict={dict} />;
}
