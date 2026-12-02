import * as cheerio from "cheerio";

export type PageExtraction = {
  url: string;
  title: string;
  description: string;
  og: Record<string, string>;
  headings: Array<{ level: number; text: string }>;
  navLinks: Array<{ text: string; href: string }>;
  buttons: string[];
  forms: Array<{
    action: string;
    method: string;
    inputs: Array<{ name: string; type: string; placeholder: string }>;
  }>;
  imageAlts: string[];
  colors: string[];
  fonts: string[];
  visibleText: string;
  warnings: string[];
  stats: {
    textLength: number;
    headingCount: number;
    linkCount: number;
    imageCount: number;
  };
};

const COLOR_RE =
  /#(?:[0-9a-fA-F]{3,4}){1,2}\b|\brgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)|\bhsla?\(\s*\d{1,3}(?:deg)?\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)/g;

const MAX_VISIBLE_CHARS = 12_000;

function cleanText(value: string | undefined | null): string {
  return (value || "").replace(/\s+/g, " ").trim();
}

function uniquePreserve<T>(items: T[], keyFn: (item: T) => string, limit: number): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of items) {
    const key = keyFn(item);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
    if (out.length >= limit) break;
  }
  return out;
}

export function extractPage(html: string, url: string): PageExtraction {
  const $ = cheerio.load(html);
  const warnings: string[] = [];

  $("script, style, noscript, svg, iframe, template").remove();

  const title =
    cleanText($("title").first().text()) ||
    cleanText($('meta[property="og:title"]').attr("content")) ||
    "";

  const description =
    cleanText($('meta[name="description"]').attr("content")) ||
    cleanText($('meta[property="og:description"]').attr("content")) ||
    "";

  const og: Record<string, string> = {};
  $('meta[property^="og:"], meta[name^="twitter:"]').each((_, el) => {
    const property =
      $(el).attr("property") || $(el).attr("name") || "";
    const content = cleanText($(el).attr("content"));
    if (property && content) og[property] = content;
  });

  const headings: Array<{ level: number; text: string }> = [];
  $("h1, h2, h3, h4").each((_, el) => {
    const tag = (el as { name?: string }).name || "h2";
    const level = Number(tag.replace("h", "")) || 2;
    const text = cleanText($(el).text());
    if (text) headings.push({ level, text });
  });

  const navLinks: Array<{ text: string; href: string }> = [];
  $("nav a, header a, [role='navigation'] a").each((_, el) => {
    const text = cleanText($(el).text());
    const href = cleanText($(el).attr("href"));
    if (text && href) navLinks.push({ text, href });
  });

  const buttons: string[] = [];
  $("button, a[role='button'], input[type='submit'], input[type='button'], .btn, [class*='button']").each(
    (_, el) => {
      const text =
        cleanText($(el).text()) ||
        cleanText($(el).attr("value")) ||
        cleanText($(el).attr("aria-label"));
      if (text) buttons.push(text);
    }
  );

  const forms: PageExtraction["forms"] = [];
  $("form").each((_, form) => {
    const inputs: PageExtraction["forms"][number]["inputs"] = [];
    $(form)
      .find("input, textarea, select")
      .each((__, input) => {
        inputs.push({
          name: cleanText($(input).attr("name") || $(input).attr("id")),
          type: cleanText($(input).attr("type") || input.tagName || "text"),
          placeholder: cleanText($(input).attr("placeholder")),
        });
      });
    forms.push({
      action: cleanText($(form).attr("action")),
      method: cleanText($(form).attr("method") || "get").toUpperCase(),
      inputs: uniquePreserve(inputs, (i) => `${i.name}|${i.type}|${i.placeholder}`, 20),
    });
  });

  const imageAlts: string[] = [];
  $("img").each((_, el) => {
    const alt = cleanText($(el).attr("alt"));
    if (alt) imageAlts.push(alt);
  });

  const colors = new Set<string>();
  const themeColor = cleanText(
    $('meta[name="theme-color"]').attr("content") ||
      $('meta[name="msapplication-TileColor"]').attr("content")
  );
  if (themeColor) colors.add(themeColor);

  const styleBlocks = $("style")
    .map((_, el) => $(el).html() || "")
    .get()
    .join("\n");
  const styleAttrColors = $("[style]")
    .map((_, el) => $(el).attr("style") || "")
    .get()
    .join("\n");
  for (const match of `${styleBlocks}\n${styleAttrColors}`.matchAll(COLOR_RE)) {
    colors.add(match[0]);
    if (colors.size >= 24) break;
  }

  const fonts = new Set<string>();
  $('link[rel="stylesheet"], link[href*="fonts"]').each((_, el) => {
    const href = cleanText($(el).attr("href"));
    if (!href) return;
    if (/fonts\.google|font|typekit|fonts\.cdn/i.test(href)) fonts.add(href);
  });
  $("style").each((_, el) => {
    const css = $(el).html() || "";
    const familyMatches = css.match(/font-family:\s*([^;}{]+)/gi) || [];
    for (const m of familyMatches.slice(0, 10)) {
      fonts.add(cleanText(m.replace(/font-family:\s*/i, "")));
    }
  });

  const bodyText = cleanText($("body").text());
  let visibleText = bodyText;
  if (visibleText.length > MAX_VISIBLE_CHARS) {
    visibleText = `${visibleText.slice(0, MAX_VISIBLE_CHARS)}…`;
    warnings.push(
      "Visible text was truncated to fit the model context budget."
    );
  }

  if (bodyText.length < 180 && headings.length < 2) {
    warnings.push(
      "Very little HTML content was found. This page may be JavaScript-rendered or blocked. The prompt was generated from the limited signals available (title, meta, and any static HTML)."
    );
  }

  return {
    url,
    title,
    description,
    og,
    headings: headings.slice(0, 40),
    navLinks: uniquePreserve(navLinks, (l) => `${l.text}|${l.href}`, 30),
    buttons: uniquePreserve(buttons, (b) => b.toLowerCase(), 30),
    forms: forms.slice(0, 10),
    imageAlts: uniquePreserve(imageAlts, (a) => a.toLowerCase(), 30),
    colors: [...colors].slice(0, 24),
    fonts: [...fonts].slice(0, 12),
    visibleText,
    warnings,
    stats: {
      textLength: bodyText.length,
      headingCount: headings.length,
      linkCount: $("a[href]").length,
      imageCount: $("img").length,
    },
  };
}

export function formatExtractionForPrompt(page: PageExtraction): string {
  return JSON.stringify(
    {
      url: page.url,
      title: page.title,
      description: page.description,
      openGraph: page.og,
      headings: page.headings,
      navigation: page.navLinks,
      buttonsAndCtas: page.buttons,
      forms: page.forms,
      imageAlts: page.imageAlts,
      colorsFound: page.colors,
      fontsFound: page.fonts,
      visibleTextSample: page.visibleText,
      stats: page.stats,
      extractionWarnings: page.warnings,
    },
    null,
    2
  );
}
