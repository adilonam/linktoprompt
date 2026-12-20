import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { LocaleLink } from "@/components/i18n/locale-link";
import { LogoMark } from "@/components/logo-mark";
import type { Dictionary } from "@/lib/i18n/types";
import type { Locale } from "@/lib/i18n/locales";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function SiteHeader({ locale, dict }: Props) {
  const nav = [
    { href: "/how-it-works", label: dict.nav.howItWorks },
    { href: "/blog", label: dict.nav.blog },
    { href: "/faq", label: dict.nav.faq },
    { href: "/about", label: dict.nav.about },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-blue-100/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <LocaleLink
          locale={locale}
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <LogoMark
            size={36}
            className="h-9 w-9"
            alt="LinkToPrompt"
            priority
          />
          <span className="text-lg font-bold tracking-tight text-navy">
            LinkToPrompt
          </span>
        </LocaleLink>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={dict.nav.primaryAria}
        >
          {nav.map((item) => (
            <LocaleLink
              key={item.href}
              locale={locale}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-navy/75 transition hover:bg-blue-50 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {item.label}
            </LocaleLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher
            locale={locale}
            label={dict.nav.language}
            compact
          />
          <LocaleLink
            locale={locale}
            href="/#tool"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[linear-gradient(135deg,#1D1A49_0%,#3880F4_100%)] px-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:px-3.5"
          >
            <LogoMark size={16} padded />
            <span className="hidden sm:inline">{dict.nav.tryItFree}</span>
          </LocaleLink>
        </div>
      </div>
    </header>
  );
}
