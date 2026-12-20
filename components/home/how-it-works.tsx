import { ArrowRight, ClipboardPaste, Wand2, type LucideIcon } from "lucide-react";
import { LocaleLink } from "@/components/i18n/locale-link";
import { LogoMark } from "@/components/logo-mark";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/i18n/types";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function HowItWorksSection({ locale, dict }: Props) {
  const icons: Array<LucideIcon | "brand"> = [ClipboardPaste, Wand2, "brand"];

  return (
    <section
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
      aria-labelledby="how-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            {dict.howSection.eyebrow}
          </p>
          <h2
            id="how-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl"
          >
            {dict.howSection.title}
          </h2>
          <p className="mt-3 text-navy/65">{dict.howSection.subtitle}</p>
        </div>
        <LocaleLink
          locale={locale}
          href="/how-it-works"
          className="inline-flex items-center gap-1 rounded text-sm font-semibold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {dict.howSection.fullGuide}
          <ArrowRight className="h-4 w-4 flip-rtl" aria-hidden />
        </LocaleLink>
      </div>
      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {dict.howSection.steps.map((step, index) => {
          const icon = icons[index];
          const Icon = icon === "brand" ? null : icon;
          return (
            <li
              key={step.title}
              className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-blue text-brand">
                  {Icon ? (
                    <Icon className="h-5 w-5" aria-hidden />
                  ) : (
                    <LogoMark size={22} className="h-[22px] w-[22px]" />
                  )}
                </span>
                <span className="text-sm font-semibold text-navy/45">
                  {dict.howSection.stepLabel.replace("{n}", String(index + 1))}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">
                {step.body}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
