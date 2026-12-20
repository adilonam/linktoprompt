import { LocaleLink } from "@/components/i18n/locale-link";
import { CONTACT_EMAIL } from "@/lib/config";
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
    path: "/about",
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
  });
}

export default async function AboutPage({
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
        {dict.about.eyebrow}
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
        {dict.about.title}
      </h1>
      <div className="mt-6 space-y-4 leading-relaxed text-navy/75">
        {dict.about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>
            {paragraph.includes("{email}") ? (
              <>
                {paragraph.split("{email}")[0]}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-brand hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                {paragraph.split("{email}")[1]}
              </>
            ) : (
              paragraph
            )}
          </p>
        ))}
      </div>
      <p className="mt-8">
        <LocaleLink
          locale={locale}
          href="/#tool"
          className="font-semibold text-brand hover:underline"
        >
          {dict.about.tryLink}
        </LocaleLink>
      </p>
    </div>
  );
}
