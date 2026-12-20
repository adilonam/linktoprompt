import type { ReactNode } from "react";
import { CONTACT_EMAIL, GTM_ID } from "@/lib/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { notFound } from "next/navigation";

function fill(text: string): ReactNode {
  if (text.includes("{email}")) {
    const [before, after] = text.split("{email}");
    return (
      <>
        {before}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-semibold text-brand hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        {after}
      </>
    );
  }
  if (text.includes("{gtmId}")) {
    return text.replace("{gtmId}", GTM_ID);
  }
  return text;
}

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
    path: "/privacy",
    title: dict.privacy.metaTitle,
    description: dict.privacy.metaDescription,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">
        {dict.privacy.eyebrow}
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
        {dict.privacy.title}
      </h1>
      <p className="mt-3 text-sm text-navy/55">{dict.privacy.lastUpdated}</p>
      <div className="prose-like mt-8 space-y-5 leading-relaxed text-navy/75">
        <p>{dict.privacy.intro}</p>
        {dict.privacy.sections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-xl font-bold text-navy">{section.heading}</h2>
            {section.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)} className="mt-2">
                {fill(p)}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-2 list-disc space-y-2 ps-5">
                {section.bullets.map((b) => (
                  <li key={b.slice(0, 40)}>{fill(b)}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
