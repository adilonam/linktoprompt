import type { ReactNode } from "react";
import { LocaleLink } from "@/components/i18n/locale-link";
import { JsonLd } from "@/components/json-ld";
import type { BlogPost } from "@/lib/blog";
import { getRelatedPosts } from "@/lib/blog";
import { getLocalizedPost } from "@/lib/blog/localize";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import type { Locale } from "@/lib/i18n/locales";
import { localePath } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/i18n/types";
import { absoluteUrl, formatDate } from "@/lib/utils";

function renderInline(text: string, locale: Locale): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern =
    /(\*\*[^*]+\*\*|\[([^\]]+)\]\((\/#tool|https:\/\/(?:www\.)?linktoprompt\.com(?:\/[^\s)]*)?|\/(?:blog(?:\/[a-z0-9-]+)?|how-it-works|faq|about))\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }

    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={`b-${key++}`} className="font-semibold text-navy">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      const label = match[2];
      const rawHref = match[3];
      const internalHref = rawHref.startsWith("http")
        ? (() => {
            try {
              const u = new URL(rawHref);
              return `${u.pathname || "/"}${u.hash || ""}` || "/";
            } catch {
              return "/";
            }
          })()
        : rawHref;
      nodes.push(
        <LocaleLink
          key={`a-${key++}`}
          locale={locale}
          href={internalHref}
          className="font-semibold text-brand hover:underline"
        >
          {label}
        </LocaleLink>,
      );
    }
    last = match.index + token.length;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

type Props = {
  post: BlogPost;
  locale: Locale;
  dict: Dictionary;
};

export function BlogArticle({ post: rawPost, locale, dict }: Props) {
  const post = getLocalizedPost(rawPost.slug, locale) ?? rawPost;
  const related = getRelatedPosts(post.slug, 3).map(
    (p) => getLocalizedPost(p.slug, locale) ?? p,
  );
  const pageUrl = absoluteUrl(localePath(locale, `/blog/${post.slug}`));

  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    inLanguage: locale,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
    mainEntityOfPage: pageUrl,
    keywords: post.keywords.join(", "),
  };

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
      { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
    ],
  };

  const faqLd =
    post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <JsonLd data={blogPosting} />
      <JsonLd data={breadcrumbs} />
      {faqLd && <JsonLd data={faqLd} />}

      <nav className="text-sm text-navy/55" aria-label={dict.blog.breadcrumbAria}>
        <LocaleLink locale={locale} href="/" className="hover:text-brand">
          {dict.blog.home}
        </LocaleLink>
        <span className="mx-2">/</span>
        <LocaleLink locale={locale} href="/blog" className="hover:text-brand">
          {dict.nav.blog}
        </LocaleLink>
        <span className="mx-2">/</span>
        <span className="text-navy/80">{post.title}</span>
      </nav>

      <header className="mt-6">
        <p className="text-sm text-navy/55">
          {formatDate(post.publishedAt, locale)}
          {post.updatedAt
            ? ` · ${dict.blog.updated} ${formatDate(post.updatedAt, locale)}`
            : ""}{" "}
          · {post.readingTime} {dict.blog.read}
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-navy sm:text-[2.6rem]">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-navy/70">{post.description}</p>
      </header>

      <div className="mt-10 space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-bold text-navy">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 64)}
                className="mt-3 leading-relaxed text-navy/75"
              >
                {renderInline(paragraph, locale)}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-3 list-disc space-y-2 ps-5 text-navy/75">
                {section.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 64)}>
                    {renderInline(bullet, locale)}
                  </li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[36rem] border-collapse text-sm text-navy/80">
                  <thead>
                    <tr className="border-b border-blue-100 bg-soft-blue/50 text-left">
                      {section.table.headers.map((header) => (
                        <th
                          key={header}
                          className="px-3 py-2 font-semibold text-navy"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr
                        key={row.join("|").slice(0, 80)}
                        className="border-b border-blue-50 align-top"
                      >
                        {row.map((cell, cellIndex) => (
                          <td
                            key={`${cell.slice(0, 32)}-${cellIndex}`}
                            className="px-3 py-2 leading-relaxed"
                          >
                            {renderInline(cell, locale)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {post.faq.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-navy">{dict.blog.faqHeading}</h2>
          <div className="mt-5 space-y-4">
            {post.faq.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-blue-100 bg-soft-blue/40 p-5"
              >
                <h3 className="font-bold text-navy">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/70">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-14 rounded-2xl bg-[linear-gradient(135deg,#1D1A49,#3880F4)] p-7 text-white shadow-lg">
        <h2 className="text-2xl font-bold">{dict.blog.tryTitle}</h2>
        <p className="mt-2 text-blue-50/90">{dict.blog.tryBody}</p>
        <LocaleLink
          locale={locale}
          href="/#tool"
          className="mt-5 inline-flex h-11 items-center rounded-xl bg-white px-4 text-sm font-semibold text-navy transition hover:bg-blue-50"
        >
          {dict.blog.openTool}
        </LocaleLink>
      </section>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-navy">{dict.blog.related}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <LocaleLink
                  locale={locale}
                  href={`/blog/${item.slug}`}
                  className="block h-full rounded-2xl border border-blue-100 p-4 transition hover:border-brand/30 hover:shadow-sm"
                >
                  <p className="font-semibold text-navy">{item.title}</p>
                  <p className="mt-2 text-xs text-navy/55">{item.readingTime}</p>
                </LocaleLink>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
