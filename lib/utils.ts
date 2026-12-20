import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function absoluteUrl(path = "/"): string {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.linktoprompt.com";
  // Homepage canonical as emitted by Next metadata (no trailing slash).
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Trim whitespace and prepend https:// when the user pasted a bare domain
 * or path (e.g. example.com, www.example.com/pricing) without a scheme.
 * Leaves http(s) and other explicit schemes untouched.
 */
export function normalizeUserUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/** Returns a normalized http(s) URL, or null when the input is not usable. */
export function parseHttpUrl(raw: string): string | null {
  const normalized = normalizeUserUrl(raw);
  if (!normalized) return null;
  try {
    const parsed = new URL(normalized);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    if (!parsed.hostname) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

const DATE_LOCALES: Record<string, string> = {
  en: "en-US",
  es: "es-ES",
  de: "de-DE",
  ja: "ja-JP",
  fr: "fr-FR",
  pt: "pt-BR",
  ru: "ru-RU",
  it: "it-IT",
  zh: "zh-CN",
  nl: "nl-NL",
  ar: "ar",
  hi: "hi-IN",
};

export function formatDate(iso: string, locale = "en"): string {
  const tag = DATE_LOCALES[locale] || locale || "en-US";
  return new Intl.DateTimeFormat(tag, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}
