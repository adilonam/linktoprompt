import Link from "next/link";
import { Sparkles } from "lucide-react";
import { FaqSection } from "@/components/home/faq";
import { HowItWorksSection } from "@/components/home/how-it-works";
import { PopularGuidesSection } from "@/components/home/popular-guides";
import { UseCasesSection } from "@/components/home/use-cases";
import { JsonLd } from "@/components/json-ld";
import { PromptGenerator } from "@/components/prompt-generator";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/config";
import { absoluteUrl } from "@/lib/utils";

export default function HomePage() {
  const brandAlternateNames = [
    "Link to Prompt",
    "LinkToPrompt",
    "link to prompt",
    "linktoprompt",
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["WebApplication", "SoftwareApplication"],
      name: SITE_NAME,
      alternateName: brandAlternateNames,
      url: absoluteUrl("/"),
      description: SITE_DESCRIPTION,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      featureList: [
        "Convert any public URL into an AI-ready prompt",
        "Capture a full-page screenshot of the website",
        "Modes: rebuild, design, context, custom",
        "Targets: ChatGPT, Claude, Cursor, v0, Lovable, Bolt",
      ],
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
      url: absoluteUrl("/"),
      description: SITE_DESCRIPTION,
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
      url: absoluteUrl("/"),
      logo: `${SITE_URL}/logo.png`,
      email: "hello@linktoprompt.com",
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="relative overflow-hidden border-b border-blue-100 bg-[radial-gradient(ellipse_at_top,_#EEF4FE_0%,_#ffffff_55%)]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[linear-gradient(135deg,rgba(29,26,73,0.08),rgba(56,128,244,0.12))] animate-soft-pulse"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pb-20 lg:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="animate-fade-up inline-flex items-center gap-2 text-sm font-semibold text-brand">
              <Sparkles className="h-4 w-4" aria-hidden />
              LinkToPrompt
            </p>
            <h1 className="animate-fade-up-delay mt-3 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              LinkToPrompt: turn any website link into an AI prompt + full-page
              screenshot
            </h1>
            <p className="animate-fade-up-delay-2 mx-auto mt-4 max-w-2xl text-base leading-relaxed text-navy/70 sm:text-lg">
              Paste a public website URL into Link to Prompt, choose rebuild,
              design, context, or custom — then copy an AI-ready text prompt and
              an optional full-page screenshot into ChatGPT, Claude, Cursor, v0,
              Lovable, or Bolt.
            </p>
            <div className="animate-fade-up-delay-2 mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="#tool"
                className="inline-flex h-12 items-center rounded-xl bg-[linear-gradient(135deg,#1D1A49_0%,#3880F4_100%)] px-5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                Try it free
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex h-12 items-center rounded-xl border border-navy/15 bg-white/70 px-5 text-sm font-semibold text-navy transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                How it works
              </Link>
              <Link
                href="/blog"
                className="inline-flex h-12 items-center rounded-xl border border-navy/15 bg-white/70 px-5 text-sm font-semibold text-navy transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                Blog guides
              </Link>
            </div>
          </div>
          <div className="animate-fade-up-delay-2 mx-auto mt-10 max-w-5xl">
            <PromptGenerator />
          </div>
        </div>
      </section>

      <HowItWorksSection />
      <UseCasesSection />
      <FaqSection />
      <PopularGuidesSection />
    </>
  );
}
