/**
 * Translate every English blog post into every UI locale via Vercel AI Gateway.
 *
 * Requires AI_GATEWAY_API_KEY in env or .env.local
 * Run: node --env-file=.env.local scripts/translate-blog-posts.mjs
 * Optional: LOCALE=ar SLUG=url-to-nextjs-prompt CONCURRENCY=4
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "fs";
import { join } from "path";
import { spawnSync } from "child_process";

const ROOT = process.cwd();
const OUT = join(ROOT, "lib/blog/translations");
const EN_DIR = "/tmp/blog-posts-en";

const LOCALES = {
  es: { name: "Spanish", readingTime: (n) => `${n} min` },
  de: { name: "German", readingTime: (n) => `${n} Min.` },
  ja: { name: "Japanese", readingTime: (n) => `${n}分` },
  fr: { name: "French", readingTime: (n) => `${n} min` },
  pt: { name: "Portuguese (Brazil)", readingTime: (n) => `${n} min` },
  ru: { name: "Russian", readingTime: (n) => `${n} мин` },
  it: { name: "Italian", readingTime: (n) => `${n} min` },
  zh: { name: "Simplified Chinese", readingTime: (n) => `${n} 分钟` },
  nl: { name: "Dutch", readingTime: (n) => `${n} min` },
  ar: { name: "Arabic", readingTime: (n) => `${n} دقيقة` },
  hi: { name: "Hindi", readingTime: (n) => `${n} मिनट` },
};

const KEEP = [
  "LinkToPrompt",
  "ChatGPT",
  "Claude",
  "Claude Code",
  "Cursor",
  "v0",
  "Lovable",
  "Lovable.dev",
  "Bolt",
  "Bolt.new",
  "GitHub Copilot",
  "Copilot",
  "Windsurf",
  "Replit",
  "Replit Agent",
  "Gemini",
  "Google AI Studio",
  "Next.js",
  "App Router",
  "Tailwind",
  "Tailwind CSS",
  "shadcn",
  "shadcn/ui",
  "Vercel",
  "Figma",
  "Figma Make",
  "Figma AI",
  "Excalidraw",
  "OpenAI",
  "Metadata API",
  "Server Components",
  "Client Components",
  "TypeScript",
  "JavaScript",
  "HTML",
  "CSS",
  "Markdown",
  "PRD",
  "TL;DR",
  "layout.tsx",
  "page.tsx",
];

const apiKey = process.env.AI_GATEWAY_API_KEY || process.env.OPENAI_API_KEY;
// Rotate models to stay under per-model ~5 rpm gateway caps.
const MODELS = (process.env.OPENAI_MODELS ||
  "google/gemini-2.5-flash,openai/gpt-4.1-mini,openai/gpt-4o-mini")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const concurrency = Number(process.env.CONCURRENCY || MODELS.length);
const onlyLocale = process.env.LOCALE || null;
const onlySlug = process.env.SLUG || null;
const force = process.env.FORCE === "1";
const minIntervalMs = Number(process.env.MIN_INTERVAL_MS || 13000); // ~4.6 rpm per worker/model

const modelLocks = new Map(
  MODELS.map((m) => [m, { nextAt: 0, chain: Promise.resolve() }]),
);
let modelCursor = 0;

function nextModel() {
  const model = MODELS[modelCursor % MODELS.length];
  modelCursor += 1;
  return model;
}

async function withModelSlot(model, fn) {
  const lock = modelLocks.get(model);
  const run = lock.chain.then(async () => {
    const wait = Math.max(0, lock.nextAt - Date.now());
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    try {
      return await fn();
    } finally {
      lock.nextAt = Date.now() + minIntervalMs;
    }
  });
  // Keep the chain alive even if this call fails
  lock.chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

if (!apiKey) {
  console.error("Missing AI_GATEWAY_API_KEY / OPENAI_API_KEY");
  process.exit(1);
}

function loadEnglishPosts() {
  // Prefer extracted JSON; regenerate if missing
  if (!existsSync(join(EN_DIR, "_index.json"))) {
    const r = spawnSync("pnpm", ["exec", "tsx", "scripts/extract-full-posts.mjs"], {
      cwd: ROOT,
      stdio: "inherit",
    });
    if (r.status !== 0) process.exit(r.status ?? 1);
  }
  const index = JSON.parse(readFileSync(join(EN_DIR, "_index.json"), "utf8"));
  return index.map((row) =>
    JSON.parse(readFileSync(join(EN_DIR, `${row.slug}.json`), "utf8")),
  );
}

function localizeReadingTime(en, fn) {
  const m = String(en).match(/^(\d+)\s*min\.?$/i);
  return m ? fn(Number(m[1])) : en;
}

function serializeTranslation(t) {
  return `import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = ${JSON.stringify(t, null, 2)};

export default translation;
`;
}

function shapeOk(en, tr) {
  if (!tr?.title || !tr?.description || !tr?.readingTime) return false;
  if (!Array.isArray(tr.sections) || tr.sections.length !== en.sections.length) return false;
  if (!Array.isArray(tr.faq) || tr.faq.length !== en.faq.length) return false;
  for (let i = 0; i < en.sections.length; i++) {
    const s = en.sections[i];
    const t = tr.sections[i];
    if (!t?.heading || !Array.isArray(t.paragraphs)) return false;
    if (t.paragraphs.length !== s.paragraphs.length) return false;
    if ((s.bullets?.length || 0) > 0) {
      if (!Array.isArray(t.bullets) || t.bullets.length !== s.bullets.length) return false;
    }
    if (s.table) {
      if (!t.table) return false;
      if (t.table.headers?.length !== s.table.headers.length) return false;
      if (t.table.rows?.length !== s.table.rows.length) return false;
      for (let r = 0; r < s.table.rows.length; r++) {
        if (t.table.rows[r]?.length !== s.table.rows[r].length) return false;
      }
    }
  }
  for (const item of tr.faq) {
    if (!item?.question || !item?.answer) return false;
  }
  return true;
}

function existingOk(path, en) {
  if (!existsSync(path)) return false;
  try {
    const src = readFileSync(path, "utf8");
    const match = src.match(/const translation: BlogPostTranslation = (\{[\s\S]*\});\s*\n\s*export default/);
    if (!match) return false;
    const tr = JSON.parse(match[1]);
    return shapeOk(en, tr) && tr.title !== en.title;
  } catch {
    return false;
  }
}

async function translatePost(en, locale, cfg) {
  const payload = {
    title: en.title,
    description: en.description,
    sections: en.sections.map((s) => ({
      heading: s.heading,
      paragraphs: s.paragraphs,
      ...(s.bullets ? { bullets: s.bullets } : {}),
      ...(s.table
        ? { table: { headers: s.table.headers, rows: s.table.rows } }
        : {}),
    })),
    faq: en.faq,
  };

  const system = `You are a professional localization translator for LinkToPrompt (https://www.linktoprompt.com), a free tool that turns a public URL into an AI-ready text prompt plus optional full-page screenshot.

Translate the JSON blog post into natural, high-quality ${cfg.name}.

Rules:
- Preserve meaning faithfully. Do NOT invent statistics, testimonials, ratings, benchmarks, or awards.
- Keep these product/tool/tech names EXACTLY as-is (do not translate): ${KEEP.join(", ")}.
- Keep file names, code identifiers, and path snippets inside backticks unchanged (e.g. \`app/layout.tsx\`, \`page.tsx\`, \`'use client'\`).
- Keep Markdown markers: **bold**, [label](url) — translate link labels, keep URLs unchanged.
- Keep internal paths like /blog/..., /how-it-works, /#tool unchanged inside markdown links.
- Return ONLY valid JSON with the exact same object shape and array lengths as the input (title, description, sections[], faq[]).
- Every section must include the same number of paragraphs; include bullets/table only when present in the input, with identical array dimensions.
- Do not add commentary.`;

  const user = `Translate this blog post JSON to ${cfg.name}:\n\n${JSON.stringify(payload)}`;

  let lastErr;
  for (let attempt = 1; attempt <= 8; attempt++) {
    const model = nextModel();
    try {
      const content = await withModelSlot(model, async () => {
        const res = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model,
            temperature: 0.2,
            response_format: { type: "json_object" },
            messages: [
              { role: "system", content: system },
              { role: "user", content: user },
            ],
          }),
        });

        if (res.status === 429) {
          const text = await res.text();
          const retryMatch = text.match(/Retry after (\d+)/i);
          const retrySec = retryMatch ? Number(retryMatch[1]) : 15;
          await new Promise((r) => setTimeout(r, (retrySec + 1) * 1000));
          throw new Error(`Gateway 429 on ${model}`);
        }

        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Gateway ${res.status} ${model}: ${text.slice(0, 300)}`);
        }

        const data = await res.json();
        const raw = data.choices?.[0]?.message?.content;
        if (!raw) throw new Error(`Empty model response from ${model}`);
        return raw;
      });

      let parsed;
      try {
        parsed = JSON.parse(content);
      } catch {
        const m = content.match(/\{[\s\S]*\}/);
        if (!m) throw new Error("Could not parse JSON from model");
        parsed = JSON.parse(m[0]);
      }

      const translation = {
        title: parsed.title,
        description: parsed.description,
        readingTime: localizeReadingTime(en.readingTime, cfg.readingTime),
        sections: parsed.sections,
        faq: parsed.faq,
      };

      if (!shapeOk(en, translation)) {
        throw new Error("Translated shape mismatch");
      }

      return translation;
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
  throw lastErr || new Error("translatePost failed");
}

async function mapPool(items, limit, fn) {
  const results = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

async function main() {
  const posts = loadEnglishPosts().filter((p) => !onlySlug || p.slug === onlySlug);
  const locales = Object.entries(LOCALES).filter(([code]) => !onlyLocale || code === onlyLocale);

  const jobs = [];
  for (const [locale, cfg] of locales) {
    mkdirSync(join(OUT, locale), { recursive: true });
    for (const post of posts) {
      jobs.push({ locale, cfg, post });
    }
  }

  console.log(
    `Jobs: ${jobs.length} (concurrency=${concurrency}, models=${MODELS.join("|")})`,
  );

  let done = 0;
  let skipped = 0;
  let failed = 0;

  await mapPool(jobs, concurrency, async ({ locale, cfg, post }) => {
    const path = join(OUT, locale, `${post.slug}.ts`);
    if (!force && existingOk(path, post)) {
      skipped += 1;
      done += 1;
      console.log(`skip  ${locale}/${post.slug}`);
      return;
    }

    try {
      const translation = await translatePost(post, locale, cfg);
      writeFileSync(path, serializeTranslation(translation), "utf8");
      done += 1;
      console.log(`ok    ${locale}/${post.slug} (${done}/${jobs.length})`);
    } catch (err) {
      failed += 1;
      done += 1;
      console.error(`FAIL  ${locale}/${post.slug}: ${err.message}`);
    }
  });

  console.log(`\nDone. skipped=${skipped} failed=${failed} total=${jobs.length}`);
  if (failed > 0) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
