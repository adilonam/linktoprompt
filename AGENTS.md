<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# LinkToPrompt agent guide

## Product

LinkToPrompt (https://www.linktoprompt.com) turns a public URL into a ready-to-use AI prompt.

Modes: rebuild | design | context | custom  
Target tools: chatgpt | claude | cursor | v0 | lovable | bolt | generic  
UI locales (12): en | es | de | ja | fr | pt | ru | it | zh | nl | ar | hi — routes under `/{locale}/...`
Prompt output languages: same 12 codes (see `lib/config.ts` `LANGUAGES`)

## Architecture

- **Framework**: Next.js App Router, TypeScript, Tailwind CSS v4, pnpm
- **i18n**: `app/[locale]/...` routes; `proxy.ts` redirects bare paths → `/en/...`; UI strings in `lib/i18n/dictionaries/{locale}.ts`; blog post overlays in `lib/blog/translations/{locale}/{slug}.ts` with English fallback via `lib/blog/localize.ts`
- **UI**: `components/` (header, footer, language switcher, prompt generator, home sections, blog article)
- **API**: `app/api/generate/route.ts`
  - Zod validation (`lib/schema.ts`)
  - SSRF-safe fetch (`lib/ssrf.ts`)
  - HTML extraction with cheerio (`lib/extract.ts`)
  - Prompt construction (`lib/prompts.ts`)
  - OpenAI SDK (`lib/openai.ts`) using `OPENAI_API_KEY` + `OPENAI_MODEL` (default `gpt-4o-mini`)
  - In-memory per-IP rate limit (~10 / 10 min) in `lib/rate-limit.ts`
- **Screenshot proxy**: `app/api/screenshot/route.ts`
  - Reuses `assertSafeUrl` SSRF checks and the same rate-limit style
  - Calls `SCREENSHOT_API_URL`; sends server-only `SCREENSHOT_API_KEY` only if set
  - Never expose the key to the client; never send screenshots to OpenAI
- **Config**: `lib/config.ts` — `NEXT_PUBLIC_SITE_URL` defaults to `https://www.linktoprompt.com`
- **No accounts / no database** — do not add server-side persistence of URLs, prompts, or screenshots

## Blog workflow

1. Add a TypeScript module in `lib/blog/posts/<slug>.ts` exporting `post: BlogPost` (English source of truth)
2. Register it in `lib/blog/index.ts`
3. Required fields: slug, title, description, publishedAt, keywords, readingTime, sections, faq
4. **Ship full translations for every non-English locale in the same change.** Add `lib/blog/translations/{locale}/{slug}.ts` for each of: `es`, `de`, `ja`, `fr`, `pt`, `ru`, `it`, `zh`, `nl`, `ar`, `hi`. Each file must export a complete `BlogPostTranslation` (title, description, readingTime, every section heading/paragraph/bullet/table cell, every FAQ item)—no partial overlays.
5. Rebuild locale aggregators: `node scripts/build-blog-translation-indexes.mjs`
6. Validate: `pnpm exec tsx scripts/check-blog-translations.mjs` (must pass before merge)
7. Sitemap includes all `/{locale}/blog/{slug}` URLs automatically. RSS (`/blog/rss.xml`) and `public/llms.txt` stay English site-wide catalogs; update their English entries when posts change
8. Cross-link the tool (`/#tool` or https://www.linktoprompt.com) and at least two other posts
9. When updating an existing English post, update **every** locale translation in the same PR—untranslated locale URLs are near-duplicates and hurt indexing

### Blog translation conventions

- Keep product/tool names unchanged: LinkToPrompt, ChatGPT, Claude, Cursor, v0, Lovable, Bolt, Next.js, Tailwind, shadcn/ui, etc.
- Keep code, file names, URLs, and backtick spans unchanged; translate markdown link labels only
- Arabic (`ar`) pages use `dir="rtl"` via `isRtlLocale` in the locale layout—do not special-case layout in post content
- Do not invent facts, stats, testimonials, or benchmarks while translating

## UI page translations

Static chrome and marketing pages (home, how-it-works, FAQ, about, privacy, terms, blog index CTAs) live in `lib/i18n/dictionaries/{locale}.ts`. Keep that `Dictionary` shape in sync across all 12 locales when adding keys.

## SEO / locale attributes

- `html lang` and `dir` come from `app/[locale]/layout.tsx` (`dir="rtl"` for `ar`)
- Canonical + `hreflang` (`alternates.languages`, including `x-default`) come from `lib/i18n/metadata.ts` / `languageAlternates`
- `app/sitemap.ts` lists every locale URL for static pages and blog posts

## Content rules

- **Never invent** statistics, user numbers, testimonials, ratings, benchmarks, or awards
- Be honest: reads public HTML only; does not fully run JS-heavy pages; does not store URLs/results
- Privacy/Terms must mention OpenAI processing of extracted content
- About contact placeholder: `hello@linktoprompt.com`

## Design / visual rules

- Preserve the existing site color palette and component patterns (navy / brand blue / soft-blue surfaces). Do not restyle landing or blog chrome unless the task is explicitly visual.
- Prefer the established header/footer/article layout over introducing new card-heavy or dashboard-like compositions on marketing pages.

## Security notes

- Never hardcode or log `OPENAI_API_KEY`, `SCREENSHOT_API_KEY`, or AI Gateway keys
- Keep `.env*` ignored except `.env.example`
- SSRF checks must remain on every fetch hop (DNS + private/link-local/metadata ranges)

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm exec tsc --noEmit
pnpm build
pnpm exec tsx scripts/extract-full-posts.mjs
node --env-file=.env.local scripts/translate-blog-posts.mjs   # optional bulk translator
node scripts/build-blog-translation-indexes.mjs
pnpm exec tsx scripts/check-blog-translations.mjs
```
