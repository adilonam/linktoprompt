import { LocaleLink } from "@/components/i18n/locale-link";
import { JsonLd } from "@/components/json-ld";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/i18n/metadata";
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
    path: "/faq",
    title: dict.faqPage.metaTitle,
    description: dict.faqPage.metaDescription,
  });
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = await getDictionary(locale);
  const all = [...dict.faqSection.items, ...dict.faqPage.extra];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: all.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <JsonLd data={jsonLd} />
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">
        {dict.faqPage.eyebrow}
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
        {dict.faqPage.title}
      </h1>
      <p className="mt-4 text-lg text-navy/70">{dict.faqPage.intro}</p>
      <div className="mt-10 space-y-4">
        {all.map((faq) => (
          <section
            key={faq.question}
            className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold text-navy">{faq.question}</h2>
            <p className="mt-2 text-sm leading-relaxed text-navy/70">
              {faq.answer}
            </p>
          </section>
        ))}
      </div>
      <p className="mt-10 text-navy/70">
        {dict.faqPage.stillCurious}{" "}
        <LocaleLink
          locale={locale}
          href="/about"
          className="font-semibold text-brand hover:underline"
        >
          {dict.faqPage.about}
        </LocaleLink>{" "}
        {dict.faqPage.or}{" "}
        <LocaleLink
          locale={locale}
          href="/#tool"
          className="font-semibold text-brand hover:underline"
        >
          {dict.faqPage.tryTool}
        </LocaleLink>
        .
      </p>
    </div>
  );
}
