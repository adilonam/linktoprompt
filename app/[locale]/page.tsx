import { FaqSection } from "@/components/home/faq";
import { HowItWorksSection } from "@/components/home/how-it-works";
import { PopularGuidesSection } from "@/components/home/popular-guides";
import { UseCasesSection } from "@/components/home/use-cases";
import { LocaleLink } from "@/components/i18n/locale-link";
import { JsonLd } from "@/components/json-ld";
import { LogoMark } from "@/components/logo-mark";
import { PromptGenerator } from "@/components/prompt-generator";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, localePath, type Locale } from "@/lib/i18n/locales";
import { absoluteUrl } from "@/lib/utils";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = await getDictionary(locale);

  const brandAlternateNames = [
    "Link to Prompt",
    "LinkToPrompt",
    "link to prompt",
    "linktoprompt",
  ];

  const homeUrl = absoluteUrl(localePath(locale, "/"));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["WebApplication", "SoftwareApplication"],
      name: SITE_NAME,
      alternateName: brandAlternateNames,
      url: homeUrl,
      description: dict.meta.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      featureList: dict.home.featureList,
      inLanguage: locale,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      alternateName: brandAlternateNames,
      url: homeUrl,
      description: dict.meta.description,
      inLanguage: locale,
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        alternateName: brandAlternateNames,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      alternateName: brandAlternateNames,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: "hello@linktoprompt.com",
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_140%_90%_at_50%_-10%,_#EEF4FE_0%,_#f7f9fd_42%,_#ffffff_78%)]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[linear-gradient(180deg,rgba(56,128,244,0.12)_0%,rgba(29,26,73,0.05)_45%,transparent_100%)] animate-soft-pulse"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pb-20 lg:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="animate-fade-up inline-flex items-center gap-2 text-sm font-semibold text-brand">
              <LogoMark size={18} className="h-[18px] w-[18px]" />
              {dict.home.brand}
            </p>
            <h1 className="animate-fade-up-delay mt-3 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {dict.home.headline}
            </h1>
            <p className="animate-fade-up-delay-2 mx-auto mt-8 max-w-2xl text-base leading-relaxed text-navy/70 sm:mt-10 sm:text-lg">
              {dict.home.subhead}
            </p>
            <div className="animate-fade-up-delay-2 mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="#tool"
                className="inline-flex h-12 items-center rounded-xl bg-[linear-gradient(135deg,#1D1A49_0%,#3880F4_100%)] px-5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                {dict.home.ctaTry}
              </a>
              <LocaleLink
                locale={locale}
                href="/how-it-works"
                className="inline-flex h-12 items-center rounded-xl border border-navy/15 bg-white/70 px-5 text-sm font-semibold text-navy transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {dict.home.ctaHow}
              </LocaleLink>
              <LocaleLink
                locale={locale}
                href="/blog"
                className="inline-flex h-12 items-center rounded-xl border border-navy/15 bg-white/70 px-5 text-sm font-semibold text-navy transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {dict.home.ctaBlog}
              </LocaleLink>
            </div>
          </div>
          <div className="animate-fade-up-delay-2 mx-auto mt-10 max-w-5xl">
            <PromptGenerator dict={dict} locale={locale} />
          </div>
        </div>
      </section>

      <HowItWorksSection locale={locale} dict={dict} />
      <UseCasesSection dict={dict} />
      <FaqSection locale={locale} dict={dict} />
      <PopularGuidesSection locale={locale} dict={dict} />
    </>
  );
}
