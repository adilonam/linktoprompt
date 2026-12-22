"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  ImageIcon,
  Loader2,
  Maximize2,
  X,
} from "lucide-react";
import {
  LANGUAGES,
  MAX_OPEN_IN_URL_CHARS,
  MODES,
  TOOL_LABELS,
  TARGET_TOOLS,
  type Mode,
  type OutputLanguage,
  type TargetTool,
} from "@/lib/config";
import { LogoMark } from "@/components/logo-mark";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/i18n/types";
import { cn, countWords, parseHttpUrl } from "@/lib/utils";

type GenerateMeta = {
  notices: string[];
  page?: { title: string; url: string; stats: Record<string, number> };
};

const HIDDEN_NOTICE_RE = /Very little HTML content was found/i;

function visibleNotices(notices: string[] | undefined): string[] {
  return (notices || []).filter((notice) => !HIDDEN_NOTICE_RE.test(notice));
}

function buildScreenshotSrc(targetUrl: string) {
  const params = new URLSearchParams({
    url: targetUrl,
    full: "true",
  });
  return `/api/screenshot?${params.toString()}`;
}

/** Load an image src (blob/data/http) and return an image/png Blob for clipboard APIs. */
async function imageSrcToPngBlob(src: string): Promise<Blob> {
  const response = await fetch(src);
  if (!response.ok) {
    throw new Error("Failed to load screenshot for clipboard.");
  }
  const blob = await response.blob();
  if (blob.type === "image/png") return blob;

  const bitmap = await createImageBitmap(blob);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable.");
    ctx.drawImage(bitmap, 0, 0);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) =>
          result
            ? resolve(result)
            : reject(new Error("PNG conversion failed.")),
        "image/png",
      );
    });
    return pngBlob;
  } finally {
    bitmap.close();
  }
}

type Props = {
  dict: Dictionary;
  locale: Locale;
};

export function PromptGenerator({ dict, locale }: Props) {
  const t = dict.tool;
  const [url, setUrl] = useState("");
  const [mode, setMode] = useState<Mode>("rebuild");
  const [targetTool, setTargetTool] = useState<TargetTool>("cursor");
  const [language, setLanguage] = useState<OutputLanguage>(
    (LANGUAGES as readonly string[]).includes(locale)
      ? (locale as OutputLanguage)
      : "en",
  );
  const [customGoal, setCustomGoal] = useState("");
  const [prompt, setPrompt] = useState("");
  const [notices, setNotices] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [screenshotCopied, setScreenshotCopied] = useState(false);
  const [includeScreenshot, setIncludeScreenshot] = useState(true);
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [activeScreenshotSrc, setActiveScreenshotSrc] = useState<string | null>(
    null,
  );
  const [screenshotLoading, setScreenshotLoading] = useState(false);
  const [screenshotError, setScreenshotError] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const chars = prompt.length;
  const words = useMemo(() => countWords(prompt), [prompt]);
  const canOpenInChat =
    prompt.length > 0 && prompt.length <= MAX_OPEN_IN_URL_CHARS;
  const showOutput = Boolean(
    prompt || loading || screenshotUrl || screenshotLoading || screenshotError,
  );
  const showChatAttachHint =
    includeScreenshot &&
    (targetTool === "chatgpt" || targetTool === "claude") &&
    Boolean(activeScreenshotSrc);

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  function startScreenshot(targetUrl: string) {
    const src = buildScreenshotSrc(targetUrl);
    setScreenshotUrl(targetUrl);
    setActiveScreenshotSrc(null);
    setScreenshotError(null);
    setScreenshotLoading(true);

    void (async () => {
      try {
        const response = await fetch(src);
        if (!response.ok) {
          const data = (await response.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(
            data?.error ||
              (response.status === 503
                ? t.screenshotsNotConfigured
                : t.screenshotUnavailable),
          );
        }
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        setActiveScreenshotSrc((previous) => {
          if (previous?.startsWith("blob:")) URL.revokeObjectURL(previous);
          return objectUrl;
        });
      } catch {
        setActiveScreenshotSrc(null);
        setScreenshotError(t.previewUnavailable);
      } finally {
        setScreenshotLoading(false);
      }
    })();
  }

  async function onGenerate(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setNotices([]);
    setPrompt("");
    setLightboxOpen(false);

    const normalizedUrl = parseHttpUrl(url);
    if (!normalizedUrl) {
      setError(t.invalidUrl);
      return;
    }

    setLoading(true);

    if (includeScreenshot) {
      startScreenshot(normalizedUrl);
    } else {
      setScreenshotUrl(null);
      setActiveScreenshotSrc((previous) => {
        if (previous?.startsWith("blob:")) URL.revokeObjectURL(previous);
        return null;
      });
      setScreenshotError(null);
      setScreenshotLoading(false);
    }

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: normalizedUrl,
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
        throw new Error(data?.error || t.generationFailed);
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
            const line = part.split("\n").find((l) => l.startsWith("data: "));
            if (!line) continue;
            const payload = JSON.parse(line.slice(6)) as
              | { type: "meta"; notices?: string[] }
              | { type: "token"; text: string }
              | { type: "done" }
              | { type: "error"; error: string };

            if (payload.type === "meta") {
              setNotices(visibleNotices(payload.notices));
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
        setNotices(visibleNotices(data.notices));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t.somethingWrong);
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

  function downloadScreenshot() {
    if (!activeScreenshotSrc) return;
    const a = document.createElement("a");
    a.href = activeScreenshotSrc;
    a.download = "linktoprompt-screenshot.jpg";
    a.click();
  }

  async function copyScreenshot() {
    if (!activeScreenshotSrc) return;
    try {
      if (
        typeof ClipboardItem === "undefined" ||
        !navigator.clipboard?.write
      ) {
        return;
      }
      const pngBlob = await imageSrcToPngBlob(activeScreenshotSrc);
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": pngBlob }),
      ]);
      setScreenshotCopied(true);
      window.setTimeout(() => setScreenshotCopied(false), 2000);
    } catch {
      // Unsupported browsers / permission errors — fail quietly.
    }
  }

  const modeLabels = t.modes;
  const toolName =
    targetTool === "chatgpt" ? "ChatGPT" : targetTool === "claude" ? "Claude" : "";

  return (
    <section
      id="tool"
      className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-5 shadow-[0_20px_60px_-28px_rgba(29,26,73,0.35)] sm:p-8"
      aria-labelledby="tool-heading"
    >
      <div
        className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-brand/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 -start-10 h-56 w-56 rounded-full bg-navy/10 blur-3xl"
        aria-hidden
      />

      <div className="relative">
        <div className="mb-6 flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-lg shadow-blue-500/20 ring-1 ring-blue-100">
            <LogoMark size={28} className="h-7 w-7" />
          </div>
          <div>
            <h2
              id="tool-heading"
              className="text-xl font-bold text-navy sm:text-2xl"
            >
              {t.heading}
            </h2>
            <p className="mt-1 text-sm text-navy/65 sm:text-base">
              {t.subheading}
            </p>
          </div>
        </div>

        <form onSubmit={onGenerate} className="space-y-5">
          <div>
            <label
              htmlFor="url"
              className="mb-1.5 block text-sm font-semibold text-navy"
            >
              {t.urlLabel}
            </label>
            <input
              id="url"
              name="url"
              type="text"
              required
              inputMode="url"
              autoComplete="url"
              spellCheck={false}
              placeholder={t.urlPlaceholder}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="h-12 w-full rounded-xl border border-blue-100 bg-soft-blue/40 px-4 text-navy shadow-inner outline-none transition placeholder:text-navy/35 focus:border-brand focus:ring-2 focus:ring-brand/30"
            />
          </div>

          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold text-navy">
              {t.modeLabel}
            </legend>
            <div
              role="tablist"
              aria-label={t.modeAria}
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
                      : "text-navy/65 hover:text-navy",
                  )}
                >
                  {modeLabels[item]}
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
                {t.customGoalLabel}
              </label>
              <textarea
                id="customGoal"
                name="customGoal"
                required
                rows={3}
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                placeholder={t.customGoalPlaceholder}
                className="w-full rounded-xl border border-blue-100 bg-soft-blue/40 px-4 py-3 text-navy outline-none transition placeholder:text-navy/35 focus:border-brand focus:ring-2 focus:ring-brand/30"
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="targetTool"
                className="mb-1.5 block text-sm font-semibold text-navy"
              >
                {t.targetToolLabel}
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
              <label
                htmlFor="language"
                className="mb-1.5 block text-sm font-semibold text-navy"
              >
                {t.outputLanguageLabel}
              </label>
              <select
                id="language"
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value as OutputLanguage)
                }
                className="h-11 w-full rounded-xl border border-blue-100 bg-white px-3 text-navy outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {t.languages[lang] || lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-soft-blue/40 px-4 py-3 text-sm text-navy">
              <input
                type="checkbox"
                checked={includeScreenshot}
                onChange={(e) => setIncludeScreenshot(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-navy/30 text-brand focus:ring-brand"
              />
              <span>
                <span className="font-semibold">{t.includeScreenshotTitle}</span>
                <span className="mt-0.5 block text-navy/65">
                  {t.includeScreenshotBody}
                </span>
              </span>
            </label>
            {includeScreenshot &&
              (targetTool === "chatgpt" || targetTool === "claude") && (
                <p className="rounded-xl bg-blue-50 px-3 py-2 text-xs text-navy/70">
                  {t.chatAttachTip.replace("{tool}", toolName)}
                </p>
              )}
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full sm:w-auto"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                {t.generating}
              </>
            ) : (
              <>
                <LogoMark size={16} padded />
                {t.generate}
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

        {showOutput && (
          <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-navy">
                  {t.generatedPrompt}
                </p>
                <p className="text-xs text-navy/55" aria-live="polite">
                  {t.charsWords
                    .replace("{chars}", chars.toLocaleString(locale))
                    .replace("{words}", words.toLocaleString(locale))}
                </p>
              </div>

              <div className="relative">
                <pre
                  className="max-h-[28rem] overflow-auto rounded-2xl border border-blue-100 bg-navy/[0.03] p-4 font-mono text-[13px] leading-relaxed text-navy whitespace-pre-wrap"
                  tabIndex={0}
                >
                  {prompt || (loading ? t.streaming : t.promptPlaceholder)}
                </pre>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={copyPrompt}
                  disabled={!prompt}
                  variant="secondary"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden />
                      {t.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden />
                      {t.copy}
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
                  {t.downloadMd}
                </Button>
                {canOpenInChat && (
                  <>
                    <a
                      href={`https://chatgpt.com/?q=${encodeURIComponent(prompt)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-navy/15 px-4 text-sm font-semibold text-navy transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      {t.openChatgpt}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                    <a
                      href={`https://claude.ai/new?q=${encodeURIComponent(prompt)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-navy/15 px-4 text-sm font-semibold text-navy transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      {t.openClaude}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </>
                )}
              </div>

              {showChatAttachHint && (
                <p className="text-xs text-navy/60">{t.attachHint}</p>
              )}
            </div>

            <aside className="space-y-3" aria-label={t.screenshot}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                  <ImageIcon className="h-4 w-4 text-brand" aria-hidden />
                  {t.screenshot}
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-blue-100 bg-soft-blue/40">
                {screenshotLoading && (
                  <div
                    className="flex aspect-[16/10] animate-pulse flex-col items-center justify-center gap-2 bg-gradient-to-br from-soft-blue to-blue-100/80 text-sm text-navy/50"
                    aria-busy="true"
                    aria-label={t.capturing}
                  >
                    <Loader2
                      className="h-5 w-5 animate-spin text-brand"
                      aria-hidden
                    />
                    {t.capturing}
                  </div>
                )}

                {!screenshotLoading && activeScreenshotSrc && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="group relative block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeScreenshotSrc}
                      alt={t.screenshotAlt}
                      className="max-h-[28rem] w-full object-cover object-top"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-navy/70 py-2 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                      {t.openLarger}
                    </span>
                  </button>
                )}

                {!screenshotLoading && screenshotError && (
                  <div className="flex aspect-[16/10] flex-col items-center justify-center gap-1 px-4 text-center text-sm text-navy/45">
                    <ImageIcon className="h-5 w-5 text-navy/30" aria-hidden />
                    <p>{t.previewUnavailable}</p>
                  </div>
                )}

                {!screenshotLoading &&
                  !activeScreenshotSrc &&
                  !screenshotError &&
                  includeScreenshot && (
                    <div className="flex aspect-[16/10] items-center justify-center text-sm text-navy/45">
                      {t.screenshotAfterGenerate}
                    </div>
                  )}

                {!includeScreenshot &&
                  !screenshotLoading &&
                  !activeScreenshotSrc && (
                    <div className="flex aspect-[16/10] items-center justify-center px-4 text-center text-sm text-navy/45">
                      {t.enableScreenshot}
                    </div>
                  )}
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={copyScreenshot}
                  disabled={!activeScreenshotSrc}
                  variant="outline"
                  size="sm"
                >
                  {screenshotCopied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden />
                      {t.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden />
                      {t.copy}
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  onClick={downloadScreenshot}
                  disabled={!activeScreenshotSrc}
                  variant="outline"
                  size="sm"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  {t.download}
                </Button>
              </div>
            </aside>
          </div>
        )}
      </div>

      {lightboxOpen && activeScreenshotSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t.lightboxAria}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-auto rounded-2xl bg-white p-2 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute end-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy/80 text-white transition hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              aria-label={t.closeScreenshot}
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeScreenshotSrc}
              alt={t.enlargedAlt}
              className="max-h-[85vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
