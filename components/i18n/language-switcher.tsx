"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  LOCALES,
  LOCALE_NATIVE_NAMES,
  swapLocaleInPathname,
  type Locale,
} from "@/lib/i18n/locales";

type Props = {
  locale: Locale;
  label: string;
  compact?: boolean;
};

export function LanguageSwitcher({ locale, label, compact }: Props) {
  const pathname = usePathname() || "/";
  const router = useRouter();

  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <span className={compact ? "sr-only" : "text-navy/60"}>{label}</span>
      <select
        className="h-9 max-w-[11rem] rounded-lg border border-blue-100 bg-white px-2 text-sm font-medium text-navy outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
        value={locale}
        aria-label={label}
        onChange={(event) => {
          const next = event.target.value as Locale;
          router.push(swapLocaleInPathname(pathname, next));
        }}
      >
        {LOCALES.map((code) => (
          <option key={code} value={code}>
            {LOCALE_NATIVE_NAMES[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
