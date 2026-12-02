import dns from "node:dns/promises";
import net from "node:net";

const MAX_REDIRECTS = 3;
const FETCH_TIMEOUT_MS = 10_000;
const MAX_BYTES = 2 * 1024 * 1024;

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "metadata.google.internal",
  "metadata.google",
]);

function normalizeIp(ip: string): string {
  if (ip.startsWith("::ffff:")) return ip.slice(7);
  return ip.toLowerCase();
}

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    const n = Number(part);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    value = (value << 8) + n;
  }
  return value >>> 0;
}

function isPrivateIpv4(ip: string): boolean {
  const value = ipv4ToInt(ip);
  if (value === null) return true;

  const ranges: Array<[number, number]> = [
    [ipv4ToInt("0.0.0.0")!, ipv4ToInt("0.255.255.255")!],
    [ipv4ToInt("10.0.0.0")!, ipv4ToInt("10.255.255.255")!],
    [ipv4ToInt("100.64.0.0")!, ipv4ToInt("100.127.255.255")!],
    [ipv4ToInt("127.0.0.0")!, ipv4ToInt("127.255.255.255")!],
    [ipv4ToInt("169.254.0.0")!, ipv4ToInt("169.254.255.255")!],
    [ipv4ToInt("172.16.0.0")!, ipv4ToInt("172.31.255.255")!],
    [ipv4ToInt("192.0.0.0")!, ipv4ToInt("192.0.0.255")!],
    [ipv4ToInt("192.168.0.0")!, ipv4ToInt("192.168.255.255")!],
    [ipv4ToInt("198.18.0.0")!, ipv4ToInt("198.19.255.255")!],
    [ipv4ToInt("224.0.0.0")!, ipv4ToInt("255.255.255.255")!],
  ];

  return ranges.some(([start, end]) => value >= start && value <= end);
}

function isPrivateIpv6(ip: string): boolean {
  const normalized = normalizeIp(ip);
  if (normalized === "::" || normalized === "::1") return true;
  if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true; // ULA
  if (normalized.startsWith("fe80")) return true; // link-local
  if (normalized.startsWith("ff")) return true; // multicast
  // IPv4-mapped
  if (normalized.startsWith("::ffff:")) {
    return isPrivateIpv4(normalized.slice(7));
  }
  return false;
}

export function isBlockedIp(ip: string): boolean {
  const normalized = normalizeIp(ip);
  const version = net.isIP(normalized);
  if (version === 4) return isPrivateIpv4(normalized);
  if (version === 6) return isPrivateIpv6(normalized);
  return true;
}

export async function assertSafeUrl(inputUrl: string): Promise<string> {
  let parsed: URL;
  try {
    parsed = new URL(inputUrl);
  } catch {
    throw new Error("Invalid URL.");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only http and https URLs are allowed.");
  }

  await assertSafeHostname(parsed.hostname);
  return parsed.toString();
}

async function assertSafeHostname(hostname: string): Promise<void> {
  const host = hostname.replace(/^\[|\]$/g, "").toLowerCase();

  if (BLOCKED_HOSTNAMES.has(host) || host.endsWith(".localhost") || host.endsWith(".local")) {
    throw new Error("That host is not allowed.");
  }

  if (net.isIP(host)) {
    if (isBlockedIp(host)) {
      throw new Error("Private or local network addresses are not allowed.");
    }
    return;
  }

  let records: string[] = [];
  try {
    const result = await dns.lookup(host, { all: true, verbatim: true });
    records = result.map((entry) => entry.address);
  } catch {
    throw new Error("Could not resolve that hostname.");
  }

  if (records.length === 0) {
    throw new Error("Could not resolve that hostname.");
  }

  for (const address of records) {
    if (isBlockedIp(address)) {
      throw new Error("That hostname resolves to a private or blocked address.");
    }
  }
}

function isHtmlContentType(contentType: string | null): boolean {
  if (!contentType) return false;
  const lower = contentType.toLowerCase();
  return (
    lower.includes("text/html") ||
    lower.includes("application/xhtml+xml") ||
    lower.includes("application/xhtml")
  );
}

async function readBodyWithLimit(
  response: Response,
  maxBytes: number
): Promise<string> {
  if (!response.body) {
    const text = await response.text();
    if (new TextEncoder().encode(text).length > maxBytes) {
      throw new Error("The page is too large to process (2 MB limit).");
    }
    return text;
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > maxBytes) {
      try {
        await reader.cancel();
      } catch {
        // ignore
      }
      throw new Error("The page is too large to process (2 MB limit).");
    }
    chunks.push(value);
  }

  return new TextDecoder("utf-8", { fatal: false }).decode(
    Buffer.concat(chunks.map((c) => Buffer.from(c)))
  );
}

export type SafeFetchResult = {
  finalUrl: string;
  html: string;
  contentType: string | null;
};

export async function fetchHtmlSafe(inputUrl: string): Promise<SafeFetchResult> {
  let current = inputUrl;

  for (let redirect = 0; redirect <= MAX_REDIRECTS; redirect += 1) {
    let parsed: URL;
    try {
      parsed = new URL(current);
    } catch {
      throw new Error("Invalid URL.");
    }

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error("Only http and https URLs are allowed.");
    }

    await assertSafeHostname(parsed.hostname);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    let response: Response;
    try {
      response = await fetch(parsed.toString(), {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent":
            "LinkToPromptBot/1.0 (+https://linktoprompt.com; public HTML extraction)",
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        },
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        throw new Error("Fetching the page timed out after 10 seconds.");
      }
      throw new Error("Could not fetch that URL. The site may be blocking requests.");
    } finally {
      clearTimeout(timer);
    }

    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get("location");
      if (!location) {
        throw new Error("The site returned a redirect without a location.");
      }
      if (redirect === MAX_REDIRECTS) {
        throw new Error("Too many redirects while fetching the page.");
      }
      current = new URL(location, parsed).toString();
      continue;
    }

    if (!response.ok) {
      throw new Error(
        `The site returned HTTP ${response.status}. Try another public URL.`
      );
    }

    const contentType = response.headers.get("content-type");
    if (!isHtmlContentType(contentType)) {
      throw new Error(
        "That URL did not return HTML. LinkToPrompt only works with web pages."
      );
    }

    const html = await readBodyWithLimit(response, MAX_BYTES);
    return {
      finalUrl: parsed.toString(),
      html,
      contentType,
    };
  }

  throw new Error("Too many redirects while fetching the page.");
}
