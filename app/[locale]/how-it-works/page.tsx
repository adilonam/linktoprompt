import { LocaleLink } from "@/components/i18n/locale-link";
import { JsonLd } from "@/components/json-ld";
import { getAllLocalizedPosts, getLocalizedPost } from "@/lib/blog/localize";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, localePath, type Locale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { absoluteUrl } from "@/lib/utils";
import { notFound } from "next/navigation";

const GUIDE_SLUGS = [
  "what-is-linktoprompt",
  "screenshot-to-code-vs-url-to-prompt",
  "turn-website-into-ai-prompt",
  "copy-ui-section-from-website-ai",
  "clone-web-app-ui-with-ai",
  "website-to-figma-prompt",
  "url-to-nextjs-prompt",
  "url-to-markdown-ai-context-prompt",
  "url-to-shadcn-tailwind-prompt",
  "url-to-html-css-prompt",
  "url-to-tailwind-react-prompt",
  "clone-website-with-bolt",
  "clone-website-with-lovable",
  "clone-website-with-base44",
  "clone-website-with-replit-agent",
  "redesign-website-with-ai-prompt",
  "website-to-lovable-bolt-v0-prompt",
  "lovable-to-nextjs-prompt",
  "rebuild-online-store-bolt-lovable",
  "clone-website-with-github-copilot",
  "prompt-engineering-ai-coding-tools",
  "clone-website-with-cursor",
  "clone-website-with-gemini",
  "clone-website-with-claude-code",
  "clone-website-with-windsurf-replit-agent",
  "web-app-clone-prompt-template",
  "full-page-website-screenshot-free",
  "website-to-prd-prompt",
  "copy-ui-section-from-website-ai",
] as const;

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
    path: "/how-it-works",
    title: dict.howPage.metaTitle,
    description: dict.howPage.metaDescription,
    // Keep SERP title ≈60 chars; do not append root title.template.
    absoluteTitle: true,
  });
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = await getDictionary(locale);
  const steps = dict.howPage.steps;
  const faqs = dict.howPage.faqs;

  const guideLinks = GUIDE_SLUGS.map((slug) => {
    const post = getLocalizedPost(slug, locale);
    return post
      ? { href: `/blog/${slug}`, label: post.title }
      : null;
  }).filter((x): x is { href: string; label: string } => Boolean(x));

  // Ensure we still have links even if somehow missing
  if (guideLinks.length === 0) {
    getAllLocalizedPosts(locale)
      .slice(0, 8)
      .forEach((p) =>
        guideLinks.push({ href: `/blog/${p.slug}`, label: p.title }),
      );
  }

  const howToLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: dict.howPage.howToName,
    description: dict.howPage.howToDescription,
    totalTime: "PT2M",
    inLanguage: locale,
    tool: {
      "@type": "HowToTool",
      name: SITE_NAME,
      url: SITE_URL,
    },
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.body,
      url: absoluteUrl(localePath(locale, "/how-it-works")),
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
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
        name: dict.nav.howItWorks,
        item: absoluteUrl(localePath(locale, "/how-it-works")),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <JsonLd data={howToLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbs} />
      <nav className="text-sm text-navy/55" aria-label={dict.blog.breadcrumbAria}>
        <LocaleLink locale={locale} href="/" className="hover:text-brand">
          {dict.blog.home}
        </LocaleLink>
        <span className="mx-2">/</span>
        <span className="text-navy/80">{dict.nav.howItWorks}</span>
      </nav>
      <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand">
        {dict.howPage.eyebrow}
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
        {dict.howPage.title}
      </h1>
      <p className="mt-4 text-lg text-navy/70">{dict.howPage.intro}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <LocaleLink
          locale={locale}
          href="/#tool"
          className="inline-flex h-12 items-center rounded-xl bg-[linear-gradient(135deg,#1D1A49_0%,#3880F4_100%)] px-5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          {dict.home.ctaTry}
        </LocaleLink>
        <LocaleLink
          locale={locale}
          href="/faq"
          className="inline-flex h-12 items-center rounded-xl border border-navy/15 bg-white/70 px-5 text-sm font-semibold text-navy transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {dict.nav.faq}
        </LocaleLink>
      </div>
      <div className="mt-10 space-y-6">
        {steps.map((step, index) => (
          <section
            key={step.title}
            className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold text-navy">
              {index + 1}. {step.title}
            </h2>
            <p className="mt-2 leading-relaxed text-navy/70">{step.body}</p>
          </section>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">{dict.nav.blog}</h2>
        <ul className="mt-5 space-y-2 text-navy/70">
          <li>
            <LocaleLink
              locale={locale}
              href="/blog"
              className="font-semibold text-brand hover:underline"
            >
              {dict.guidesSection.viewAll}
            </LocaleLink>
          </li>
          {guideLinks.map((link) => (
            <li key={link.href}>
              <LocaleLink
                locale={locale}
                href={link.href}
                className="font-semibold text-brand hover:underline"
              >
                {link.label}
              </LocaleLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">{dict.blog.faqHeading}</h2>
        <div className="mt-5 space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-blue-100 bg-soft-blue/40 p-5"
            >
              <h3 className="font-bold text-navy">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-10 text-navy/70">
        <LocaleLink
          locale={locale}
          href="/#tool"
          className="font-semibold text-brand hover:underline"
        >
          {dict.blog.openTool}
        </LocaleLink>
        {" · "}
        <LocaleLink
          locale={locale}
          href="/blog"
          className="font-semibold text-brand hover:underline"
        >
          {dict.nav.blog}
        </LocaleLink>
      </p>
    </div>
  );
}
