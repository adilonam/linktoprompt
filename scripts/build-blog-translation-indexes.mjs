/**
 * Generate lib/blog/translations/{locale}/index.ts aggregators and
 * update lib/blog/translations/index.ts to import locale folders.
 *
 * Run: node scripts/build-blog-translation-indexes.mjs
 */
import { readdirSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

const root = join(process.cwd(), "lib/blog/translations");
const LOCALES = [
  "es",
  "de",
  "ja",
  "fr",
  "pt",
  "ru",
  "it",
  "zh",
  "nl",
  "ar",
  "hi",
];

function toIdent(slug) {
  return slug
    .split("-")
    .map((part, i) =>
      i === 0 ? part.replace(/[^a-zA-Z0-9_]/g, "_") : part.charAt(0).toUpperCase() + part.slice(1).replace(/[^a-zA-Z0-9_]/g, "_"),
    )
    .join("")
    .replace(/^[0-9]/, "_$&");
}

for (const locale of LOCALES) {
  const dir = join(root, locale);
  mkdirSync(dir, { recursive: true });
  const slugs = existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith(".ts") && f !== "index.ts")
        .map((f) => f.replace(/\.ts$/, ""))
        .sort()
    : [];

  const imports = slugs
    .map((slug) => `import ${toIdent(slug)} from "./${slug}";`)
    .join("\n");
  const entries = slugs
    .map((slug) => `  ${JSON.stringify(slug)}: ${toIdent(slug)},`)
    .join("\n");

  const body = `import type { BlogLocaleTranslations } from "../types";
${imports ? imports + "\n" : ""}
const translations: BlogLocaleTranslations = {
${entries}
};

export default translations;
`;

  writeFileSync(join(dir, "index.ts"), body, "utf8");
  console.log(`Wrote ${locale}/index.ts (${slugs.length} posts)`);
}

const top = `import type { Locale } from "@/lib/i18n/locales";
import type { BlogLocaleTranslations } from "./types";
import es from "./es";
import de from "./de";
import ja from "./ja";
import fr from "./fr";
import pt from "./pt";
import ru from "./ru";
import it from "./it";
import zh from "./zh";
import nl from "./nl";
import ar from "./ar";
import hi from "./hi";

const map: Partial<Record<Locale, BlogLocaleTranslations>> = {
  es,
  de,
  ja,
  fr,
  pt,
  ru,
  it,
  zh,
  nl,
  ar,
  hi,
};

export function getBlogTranslations(locale: Locale): BlogLocaleTranslations | null {
  if (locale === "en") {
    return null;
  }
  return map[locale] ?? null;
}
`;

writeFileSync(join(root, "index.ts"), top, "utf8");
console.log("Wrote translations/index.ts");
