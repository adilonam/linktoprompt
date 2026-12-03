# LinkToPrompt

Turn any link or web app into a ready-to-use AI prompt.  
Production: [https://www.linktoprompt.com](https://www.linktoprompt.com)

## Features

- Paste a public URL and generate prompts in four modes: **Rebuild**, **Copy the design**, **Page as context**, or **Custom**
- Target ChatGPT, Claude, Cursor, v0, Lovable, Bolt, or Generic
- Output languages: English, French, Spanish, Arabic, German
- Streaming generation, copy, character/word counts, Download `.md`, and Open in ChatGPT/Claude when the prompt is short enough
- Optional full-page screenshot beside the prompt, with download / lightbox
- SSRF-protected HTML fetch, cheerio extraction, OpenAI generation
- No accounts and no database — URLs, prompts, and screenshots are not stored server-side

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- pnpm
- OpenAI SDK, Zod, Cheerio, lucide-react

## Setup

```bash
pnpm install
cp .env.example .env.local
```

### Environment variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `OPENAI_API_KEY` | Yes (for generation) | — | OpenAI API key. Never commit this value. |
| `OPENAI_MODEL` | No | `gpt-4o-mini` | Chat model used by `/api/generate` |
| `NEXT_PUBLIC_SITE_URL` | No | `https://www.linktoprompt.com` | Canonical site URL for SEO metadata |
| `NEXT_PUBLIC_GTM_ID` | No | `GTM-W6NC9DBX` | Google Tag Manager container ID |
| `SCREENSHOT_API_URL` | No (screenshots) | — | Upstream screenshot API endpoint (server-only) |
| `SCREENSHOT_API_KEY` | No | — | Optional upstream API key (server-only; omitted when unset; never expose to the client) |

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

## API

`POST /api/generate`

```json
{
  "url": "https://example.com",
  "mode": "rebuild",
  "targetTool": "cursor",
  "language": "en",
  "customGoal": "",
  "stream": true
}
```

Rate limit: about 10 requests per IP per 10 minutes.

`GET /api/screenshot?url=...` (always captures a full-page screenshot; `full=true` is accepted and implied)

Server proxy to `SCREENSHOT_API_URL` (sends `x-api-key` only if `SCREENSHOT_API_KEY` is set). Returns JPEG image bytes or JSON `{ error }`. Same SSRF checks and per-IP rate-limit style as generation.

## Limitations

- Reads publicly available HTML only; JavaScript-rendered apps may yield sparse content
- Private/local/metadata addresses are blocked
- Response body capped (~2 MB), fetch timeout 10s, max 3 redirects
- Screenshots require `SCREENSHOT_API_URL` only; `SCREENSHOT_API_KEY` is optional. If the preview is missing or fails, prompt generation still works and the UI shows a muted “Preview unavailable” notice
- Screenshots are not sent to OpenAI
