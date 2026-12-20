import { LocaleLink } from "@/components/i18n/locale-link";
import { JsonLd } from "@/components/json-ld";
import { getAllLocalizedPosts } from "@/lib/blog/localize";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, localePath, type Locale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { absoluteUrl, formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = await getDictionary(raw);
  return buildPageMetadata({
    locale: raw,
    path: "/blog",
    title: dict.blog.metaTitle,
    description: dict.blog.metaDescription,
  });
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = await getDictionary(locale);
  const posts = getAllLocalizedPosts(locale);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: dict.blog.home,
        item: absoluteUrl(localePath(locale, "/")),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dict.nav.blog,
        item: absoluteUrl(localePath(locale, "/blog")),
      },
    ],
  };

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: dict.blog.collectionName,
    description: dict.blog.collectionDescription,
    url: absoluteUrl(localePath(locale, "/blog")),
    inLanguage: locale,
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
        url: absoluteUrl(localePath(locale, `/blog/${post.slug}`)),
        name: post.title,
      })),
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <JsonLd data={breadcrumbs} />
      <JsonLd data={collectionLd} />
      <nav className="text-sm text-navy/55" aria-label={dict.blog.breadcrumbAria}>
        <LocaleLink locale={locale} href="/" className="hover:text-brand">
          {dict.blog.home}
        </LocaleLink>
        <span className="mx-2">/</span>
        <span className="text-navy/80">{dict.nav.blog}</span>
      </nav>
      <div className="mt-6 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          {dict.blog.eyebrow}
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
          {dict.blog.title}
        </h1>
        <p className="mt-4 text-lg text-navy/70">
          {dict.blog.description}{" "}
          <LocaleLink
            locale={locale}
            href="/#tool"
            className="font-semibold text-brand hover:underline"
          >
            {dict.blog.startTool}
          </LocaleLink>
          {dict.blog.orRead}{" "}
          <LocaleLink
            locale={locale}
            href="/how-it-works"
            className="font-semibold text-brand hover:underline"
          >
            {dict.blog.howItWorks}
          </LocaleLink>
          {dict.blog.orSubscribe}{" "}
          <LocaleLink
            locale={locale}
            href="/blog/rss.xml"
            className="font-semibold text-brand hover:underline"
          >
            {dict.blog.rss}
          </LocaleLink>
          .
        </p>
      </div>
      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post.slug}>
            <article className="h-full rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <p className="text-xs font-medium text-navy/50">
                {formatDate(post.publishedAt, locale)} · {post.readingTime}
              </p>
              <h2 className="mt-2 text-xl font-bold text-navy">
                <LocaleLink
                  locale={locale}
                  href={`/blog/${post.slug}`}
                  className="rounded hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {post.title}
                </LocaleLink>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">
                {post.description}
              </p>
              <LocaleLink
                locale={locale}
                href={`/blog/${post.slug}`}
                className="mt-4 inline-block text-sm font-semibold text-brand hover:underline"
              >
                {dict.blog.readArticle}
              </LocaleLink>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
