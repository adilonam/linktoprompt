"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Sparkles,
} from "lucide-react";
import {
  LANGUAGE_LABELS,
  LANGUAGES,
  MAX_OPEN_IN_URL_CHARS,
  MODE_LABELS,
  MODES,
  TOOL_LABELS,
  TARGET_TOOLS,
  type Mode,
  type OutputLanguage,
  type TargetTool,
} from "@/lib/config";
import { Button } from "@/components/ui/button";
import { cn, countWords } from "@/lib/utils";

type GenerateMeta = {
  notices: string[];
  page?: { title: string; url: string; stats: Record<string, number> };
};

export function PromptGenerator() {
  const [url, setUrl] = useState("");
  const [mode, setMode] = useState<Mode>("rebuild");
  const [targetTool, setTargetTool] = useState<TargetTool>("cursor");
  const [language, setLanguage] = useState<OutputLanguage>("en");
  const [customGoal, setCustomGoal] = useState("");
  const [prompt, setPrompt] = useState("");
  const [notices, setNotices] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const chars = prompt.length;
  const words = useMemo(() => countWords(prompt), [prompt]);
  const canOpenInChat = prompt.length > 0 && prompt.length <= MAX_OPEN_IN_URL_CHARS;

  async function onGenerate(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setNotices([]);
    setPrompt("");
    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          mode,
          targetTool,
          language,
          customGoal,
          stream: true,
        }),
      });

      const contentType = response.headers.get("content-type") || "";

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error || "Generation failed.");
      }

      if (contentType.includes("text/event-stream") && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let assembled = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const parts = buffer.split("\n\n");
          buffer = parts.pop() || "";

          for (const part of parts) {
            const line = part
              .split("\n")
              .find((l) => l.startsWith("data: "));
            if (!line) continue;
            const payload = JSON.parse(line.slice(6)) as
              | { type: "meta"; notices?: string[] }
              | { type: "token"; text: string }
              | { type: "done" }
              | { type: "error"; error: string };

            if (payload.type === "meta") {
              setNotices(payload.notices || []);
            } else if (payload.type === "token") {
              assembled += payload.text;
              setPrompt(assembled);
            } else if (payload.type === "error") {
              throw new Error(payload.error);
            }
          }
        }
      } else {
        const data = (await response.json()) as {
          prompt: string;
          notices?: string[];
        } & GenerateMeta;
        setPrompt(data.prompt || "");
        setNotices(data.notices || []);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function copyPrompt() {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function downloadMarkdown() {
    if (!prompt) return;
    const blob = new Blob([`# LinkToPrompt\n\n${prompt}\n`], {
      type: "text/markdown;charset=utf-8",
    });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = "linktoprompt.md";
    a.click();
    URL.revokeObjectURL(href);
  }

  return (
    <section
      id="tool"
      className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-5 shadow-[0_20px_60px_-28px_rgba(29,26,73,0.35)] sm:p-8"
      aria-labelledby="tool-heading"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-navy/10 blur-3xl"
        aria-hidden
      />

      <div className="relative">
        <div className="mb-6 flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#1D1A49,#3880F4)] text-white shadow-lg shadow-blue-500/25">
            <Sparkles className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <h2 id="tool-heading" className="text-xl font-bold text-navy sm:text-2xl">
              Paste a link. Get an AI prompt.
            </h2>
            <p className="mt-1 text-sm text-navy/65 sm:text-base">
              Choose a mode, target tool, and language — then copy the result into
              your favorite AI.
            </p>
          </div>
        </div>

        <form onSubmit={onGenerate} className="space-y-5">
          <div>
            <label htmlFor="url" className="mb-1.5 block text-sm font-semibold text-navy">
              Website or web app URL
            </label>
            <input
              id="url"
              name="url"
              type="url"
              required
              inputMode="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="h-12 w-full rounded-xl border border-blue-100 bg-soft-blue/40 px-4 text-navy shadow-inner outline-none transition placeholder:text-navy/35 focus:border-brand focus:ring-2 focus:ring-brand/30"
            />
          </div>

          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold text-navy">Mode</legend>
            <div
              role="tablist"
              aria-label="Prompt mode"
              className="grid grid-cols-2 gap-2 rounded-2xl bg-soft-blue/70 p-1.5 sm:grid-cols-4"
            >
              {MODES.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={mode === item}
                  onClick={() => setMode(item)}
                  className={cn(
                    "rounded-xl px-2.5 py-2.5 text-left text-xs font-semibold transition sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                    mode === item
                      ? "bg-white text-navy shadow-sm"
                      : "text-navy/65 hover:text-navy"
                  )}
                >
                  {MODE_LABELS[item]}
                </button>
              ))}
            </div>
          </fieldset>

          {mode === "custom" && (
            <div>
              <label
                htmlFor="customGoal"
                className="mb-1.5 block text-sm font-semibold text-navy"
              >
                Your goal
              </label>
              <textarea
                id="customGoal"
                name="customGoal"
                required
                rows={3}
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                placeholder='e.g. "Write a landing page like this for my bakery"'
                className="w-full rounded-xl border border-blue-100 bg-soft-blue/40 px-4 py-3 text-navy outline-none transition placeholder:text-navy/35 focus:border-brand focus:ring-2 focus:ring-brand/30"
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="targetTool" className="mb-1.5 block text-sm font-semibold text-navy">
                Target tool
              </label>
              <select
                id="targetTool"
                value={targetTool}
                onChange={(e) => setTargetTool(e.target.value as TargetTool)}
                className="h-11 w-full rounded-xl border border-blue-100 bg-white px-3 text-navy outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
              >
                {TARGET_TOOLS.map((tool) => (
                  <option key={tool} value={tool}>
                    {TOOL_LABELS[tool]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="language" className="mb-1.5 block text-sm font-semibold text-navy">
                Output language
              </label>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as OutputLanguage)}
                className="h-11 w-full rounded-xl border border-blue-100 bg-white px-3 text-navy outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {LANGUAGE_LABELS[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Generating…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" aria-hidden />
                Generate prompt
              </>
            )}
          </Button>
        </form>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>{error}</p>
          </div>
        )}

        {notices.length > 0 && (
          <div className="mt-5 space-y-2">
            {notices.map((notice) => (
              <div
                key={notice}
                className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <p>{notice}</p>
              </div>
            ))}
          </div>
        )}

        {(prompt || loading) && (
          <div className="mt-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-navy">Generated prompt</p>
              <p className="text-xs text-navy/55" aria-live="polite">
                {chars.toLocaleString()} characters · {words.toLocaleString()} words
              </p>
            </div>

            <div className="relative">
              <pre
                className="max-h-[28rem] overflow-auto rounded-2xl border border-blue-100 bg-navy/[0.03] p-4 font-mono text-[13px] leading-relaxed text-navy whitespace-pre-wrap"
                tabIndex={0}
              >
                {prompt || (loading ? "Streaming prompt…" : "")}
              </pre>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button type="button" onClick={copyPrompt} disabled={!prompt} variant="secondary">
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden />
                    Copy
                  </>
                )}
              </Button>
              <Button
                type="button"
                onClick={downloadMarkdown}
                disabled={!prompt}
                variant="outline"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download .md
              </Button>
              {canOpenInChat && (
                <>
                  <a
                    href={`https://chatgpt.com/?q=${encodeURIComponent(prompt)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-navy/15 px-4 text-sm font-semibold text-navy transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    Open in ChatGPT
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                  <a
                    href={`https://claude.ai/new?q=${encodeURIComponent(prompt)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-navy/15 px-4 text-sm font-semibold text-navy transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    Open in Claude
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
