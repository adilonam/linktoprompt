/**
 * One-off generator: builds lib/blog/translations/{locale}.ts from English posts.
 * Run: node scripts/generate-blog-translations.mjs [locale]
 */
import { writeFileSync, readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const SEP = "\n⟦SEP⟧\n";

const LOCALES = {
  es: { google: "es", readingTime: (n) => `${n} min` },
  de: { google: "de", readingTime: (n) => `${n} Min.` },
  ja: { google: "ja", readingTime: (n) => `${n}分` },
  fr: { google: "fr", readingTime: (n) => `${n} min` },
  pt: { google: "pt", readingTime: (n) => `${n} min` },
  ru: { google: "ru", readingTime: (n) => `${n} мин` },
  it: { google: "it", readingTime: (n) => `${n} min` },
  zh: { google: "zh-CN", readingTime: (n) => `${n} 分钟` },
  nl: { google: "nl", readingTime: (n) => `${n} min` },
  ar: { google: "ar", readingTime: (n) => `${n} دقيقة` },
  hi: { google: "hi", readingTime: (n) => `${n} मिनट` },
};

const BRANDS = [
  "LinkToPrompt",
  "ChatGPT",
  "Claude",
  "Cursor",
  "v0",
  "Lovable",
  "Bolt",
  "Copilot",
  "Windsurf",
  "Replit",
  "Gemini",
  "Next.js",
  "Tailwind",
  "GitHub",
  "Vercel",
  "shadcn",
  "Google AI Studio",
  "Lovable.dev",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function protectText(text) {
  const tokens = [];
  let out = text;
  for (const brand of BRANDS) {
    const re = new RegExp(brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
    out = out.replace(re, (m) => {
      const id = `⟦B${tokens.length}⟧`;
      tokens.push({ id, value: m });
      return id;
    });
  }
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, label, href) => {
    const id = `⟦L${tokens.length}⟧`;
    tokens.push({ id, value: m, label, href, type: "link" });
    return id;
  });
  out = out.replace(/\*\*[^*]+\*\*/g, (m) => {
    const id = `⟦T${tokens.length}⟧`;
    tokens.push({ id, value: m });
    return id;
  });
  out = out.replace(/`[^`]+`/g, (m) => {
    const id = `⟦T${tokens.length}⟧`;
    tokens.push({ id, value: m });
    return id;
  });
  return { protected: out, tokens };
}

function unprotectText(text, tokens) {
  let out = text;
  for (const tok of tokens) {
    if (tok.type === "link") {
      const labelMatch = out.match(new RegExp(`${tok.id}([^⟦]+?)(?=⟦|$)`));
      if (labelMatch) {
        const translatedLabel = labelMatch[1].trim();
        out = out.replace(tok.id + labelMatch[1], `[${translatedLabel}](${tok.href})`);
      } else {
        out = out.split(tok.id).join(tok.value);
      }
    } else {
      out = out.split(tok.id).join(tok.value);
    }
  }
  for (const tok of tokens) {
    if (tok.type === "link" && out.includes(tok.id)) {
      out = out.split(tok.id).join(tok.value);
    }
  }
  return out;
}

async function translateText(text, targetLang, retries = 3) {
  if (!text.trim()) return text;
  const { protected: prot, tokens } = protectText(text);
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
    encodeURIComponent(targetLang) +
    "&dt=t&q=" +
    encodeURIComponent(prot);
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(url);
      if (res.status === 429) {
        await sleep(2000 * (attempt + 1));
        continue;
      }
      if (!res.ok) {
        throw new Error(`Translate failed ${res.status}`);
      }
      const data = await res.json();
      const translated = data[0].map((x) => x[0]).join("");
      return unprotectText(translated, tokens);
    } catch (e) {
      if (attempt === retries - 1) throw e;
      await sleep(1500 * (attempt + 1));
    }
  }
  return text;
}

async function translateMany(strings, targetLang) {
  const combined = strings.join(SEP);
  const translated = await translateText(combined, targetLang);
  const parts = translated.split(SEP);
  if (parts.length !== strings.length) {
    const fixed = [];
    for (const s of strings) {
      fixed.push(await translateText(s, targetLang));
      await sleep(80);
    }
    return fixed;
  }
  return parts;
}

function localizeReadingTime(en, readingTimeFn) {
  const m = en.match(/^(\d+)\s*min\.?$/i);
  if (m) return readingTimeFn(Number(m[1]));
  return en;
}

function tsString(s) {
  return JSON.stringify(s);
}

function serializeTranslations(obj) {
  const lines = [];
  lines.push(`import type { BlogLocaleTranslations } from "./types";`);
  lines.push("");
  lines.push("const translations: BlogLocaleTranslations = {");
  for (const [slug, post] of Object.entries(obj)) {
    lines.push(`  ${JSON.stringify(slug)}: {`);
    lines.push(`    title: ${tsString(post.title)},`);
    lines.push(`    description: ${tsString(post.description)},`);
    lines.push(`    readingTime: ${tsString(post.readingTime)},`);
    lines.push(`    sections: [`);
    for (const sec of post.sections) {
      lines.push(`      {`);
      lines.push(`        heading: ${tsString(sec.heading)},`);
      lines.push(`        paragraphs: [${sec.paragraphs.map((p) => tsString(p)).join(", ")}],`);
      lines.push(`      },`);
    }
    lines.push(`    ],`);
    lines.push(`    faq: [`);
    for (const item of post.faq) {
      lines.push(`      {`);
      lines.push(`        question: ${tsString(item.question)},`);
      lines.push(`        answer: ${tsString(item.answer)},`);
      lines.push(`      },`);
    }
    lines.push(`    ],`);
    lines.push(`  },`);
  }
  lines.push(`};`);
  lines.push("");
  lines.push("export default translations;");
  lines.push("");
  return lines.join("\n");
}

async function main() {
  const extractPath = process.env.BLOG_EXTRACT ?? "/tmp/blog-extract.json";
  const posts = JSON.parse(readFileSync(extractPath, "utf8")).sort((a, b) =>
    a.slug.localeCompare(b.slug),
  );

  const only = process.argv[2];
  const localeEntries = Object.entries(LOCALES).filter(
    ([code]) => !only || code === only,
  );

  for (const [locale, cfg] of localeEntries) {
    console.log(`\n=== ${locale} ===`);
    const out = {};

    for (const post of posts) {
      console.log(`  ${post.slug}`);
      const strings = [
        post.title,
        post.description,
        ...post.sections.flatMap((s) => [s.heading, s.firstParagraph]),
        ...post.faq.flatMap((f) => [f.question, f.answer]),
      ];
      const translated = await translateMany(strings, cfg.google);
      let idx = 0;
      const title = translated[idx++];
      const description = translated[idx++];
      const sections = post.sections.map(() => ({
        heading: translated[idx++],
        paragraphs: [translated[idx++]],
      }));
      const faq = post.faq.map(() => ({
        question: translated[idx++],
        answer: translated[idx++],
      }));

      out[post.slug] = {
        title,
        description,
        readingTime: localizeReadingTime(post.readingTime, cfg.readingTime),
        sections,
        faq,
      };
      await sleep(200);
    }

    const path = join(root, "lib/blog/translations", `${locale}.ts`);
    writeFileSync(path, serializeTranslations(out), "utf8");
    console.log(`Wrote ${path} (${Object.keys(out).length} posts)`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});