import { LocaleLink } from "@/components/i18n/locale-link";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/lib/config";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/i18n/types";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function FaqSection({ locale, dict }: Props) {
  const faqs = dict.faqSection.items;
  const jsonLd = {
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

  return (
    <section
      id="faq"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <JsonLd data={jsonLd} />
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          {dict.faqSection.eyebrow}
        </p>
        <h2
          id="faq-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl"
        >
          {dict.faqSection.title}
        </h2>
        <p className="mt-3 text-navy/65">
          {dict.faqSection.introBefore}{" "}
          <LocaleLink
            locale={locale}
            href="/faq"
            className="font-semibold text-brand hover:underline"
          >
            {dict.faqSection.faqPage}
          </LocaleLink>
          {dict.faqSection.introMid}{" "}
          <LocaleLink
            locale={locale}
            href="/how-it-works"
            className="font-semibold text-brand hover:underline"
          >
            {dict.faqSection.howItWorks}
          </LocaleLink>
          {dict.faqSection.introOr}{" "}
          <LocaleLink
            locale={locale}
            href="/blog"
            className="font-semibold text-brand hover:underline"
          >
            {dict.faqSection.blog}
          </LocaleLink>
          {dict.faqSection.introEnd}
        </p>
      </div>
      <div className="mt-8 divide-y divide-blue-100 rounded-2xl border border-blue-100 bg-white">
        {faqs.map((faq) => (
          <details key={faq.question} className="group px-5 py-4">
            <summary className="cursor-pointer list-none rounded font-semibold text-navy outline-none marker:content-none focus-visible:ring-2 focus-visible:ring-brand">
              <span className="flex items-center justify-between gap-4">
                {faq.question}
                <span className="text-brand transition group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-navy/65">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
      <p className="sr-only">{SITE_URL}</p>
    </section>
  );
}
