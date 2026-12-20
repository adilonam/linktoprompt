import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { LocaleLink } from "@/components/i18n/locale-link";
import { LogoMark } from "@/components/logo-mark";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/i18n/types";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function SiteFooter({ locale, dict }: Props) {
  const columns = [
    {
      title: dict.footer.product,
      links: [
        { href: "/#tool", label: dict.footer.tryTool },
        { href: "/how-it-works", label: dict.footer.howItWorks },
        { href: "/faq", label: dict.footer.faq },
      ],
    },
    {
      title: dict.footer.learn,
      links: [
        { href: "/blog", label: dict.footer.blog },
        {
          href: "/blog/website-to-prd-prompt",
          label: dict.footer.guideLinks.websiteToPrd,
        },
        {
          href: "/blog/lovable-to-nextjs-prompt",
          label: dict.footer.guideLinks.lovableToNextjs,
        },
        {
          href: "/blog/prompt-engineering-ai-coding-tools",
          label: dict.footer.guideLinks.promptEngineering,
        },
        {
          href: "/blog/clone-website-with-github-copilot",
          label: dict.footer.guideLinks.cloneCopilot,
        },
        {
          href: "/blog/turn-website-into-ai-prompt",
          label: dict.footer.guideLinks.websiteToAi,
        },
        {
          href: "/blog/website-to-lovable-bolt-v0-prompt",
          label: dict.footer.guideLinks.lovableBoltV0,
        },
        {
          href: "/blog/clone-website-with-cursor",
          label: dict.footer.guideLinks.cloneCursor,
        },
      ],
    },
    {
      title: dict.footer.company,
      links: [
        { href: "/about", label: dict.footer.about },
        { href: "/privacy", label: dict.footer.privacy },
        { href: "/terms", label: dict.footer.terms },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <LocaleLink
            locale={locale}
            href="/"
            className="inline-flex items-center gap-2.5"
          >
            <LogoMark size={32} className="h-8 w-8" />
            <span className="text-lg font-bold">LinkToPrompt</span>
          </LocaleLink>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-100/80">
            {dict.footer.tagline}
          </p>
          <div className="mt-4 [&_select]:border-white/20 [&_select]:bg-navy [&_select]:text-white [&_span]:text-blue-100/70">
            <LanguageSwitcher locale={locale} label={dict.nav.language} />
          </div>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-semibold text-white">{column.title}</p>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <LocaleLink
                    locale={locale}
                    href={link.href}
                    className="rounded text-sm text-blue-100/75 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {link.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-blue-100/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{dict.footer.copyright}</p>
          <p>{dict.footer.privacyNote}</p>
        </div>
      </div>
    </footer>
  );
}
