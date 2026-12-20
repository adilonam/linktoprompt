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
- **i18n**: `app/[locale]/...` routes; `proxy.ts` redirects bare paths → `/en/...`; dictionaries in `lib/i18n/dictionaries/`; blog overlays in `lib/blog/translations/` with English fallback via `lib/blog/localize.ts`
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

1. Add a TypeScript module in `lib/blog/posts/<slug>.ts` exporting `post: BlogPost`
2. Register it in `lib/blog/index.ts`
3. Required fields: slug, title, description, publishedAt, keywords, readingTime, sections, faq
4. Sitemap, RSS (`/blog/rss.xml`), and `public/llms.txt` should stay in sync when posts change
5. Cross-link the tool (`/#tool` or https://www.linktoprompt.com) and at least two other posts

## Content rules

- **Never invent** statistics, user numbers, testimonials, ratings, benchmarks, or awards
- Be honest: reads public HTML only; does not fully run JS-heavy pages; does not store URLs/results
- Privacy/Terms must mention OpenAI processing of extracted content
- About contact placeholder: `hello@linktoprompt.com`

## Security notes

- Never hardcode or log `OPENAI_API_KEY` or `SCREENSHOT_API_KEY`
- Keep `.env*` ignored except `.env.example`
- SSRF checks must remain on every fetch hop (DNS + private/link-local/metadata ranges)

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
