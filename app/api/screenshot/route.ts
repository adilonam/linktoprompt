import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { assertSafeUrl } from "@/lib/ssrf";

const SCREENSHOT_TIMEOUT_MS = 60_000;

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function parseFullPage(value: string | null): boolean {
  if (!value) return false;
  return value === "1" || value.toLowerCase() === "true";
}

async function handleScreenshot(request: Request, url: string, fullPage: boolean) {
  const apiUrl = process.env.SCREENSHOT_API_URL?.trim();
  const apiKey = process.env.SCREENSHOT_API_KEY?.trim();

  if (!apiUrl) {
    return errorResponse("Screenshots are not configured", 503);
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(ip, "screenshot");
  if (!limit.allowed) {
    return errorResponse(
      "Too many screenshot requests from this IP. Please wait a few minutes and try again.",
      429
    );
  }

  let safeUrl: string;
  try {
    safeUrl = await assertSafeUrl(url);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invalid or blocked URL.";
    return errorResponse(message, 400);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SCREENSHOT_TIMEOUT_MS);

  try {
    const upstream = await fetch(apiUrl, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { "x-api-key": apiKey } : {}),
      },
      body: JSON.stringify({
        url: safeUrl,
        width: 1280,
        height: 800,
        fullPage,
        format: "jpeg",
        quality: 75,
      }),
    });

    const contentType = upstream.headers.get("content-type") || "";

    if (!upstream.ok) {
      let message = "Screenshot capture failed.";
      if (contentType.includes("application/json")) {
        const data = (await upstream.json().catch(() => null)) as {
          error?: string;
        } | null;
        if (data?.error) message = data.error;
      }
      const status = [400, 401, 422, 429, 503, 504].includes(upstream.status)
        ? upstream.status
        : 502;
      return errorResponse(message, status);
    }

    if (!contentType.startsWith("image/")) {
      return errorResponse("Screenshot service returned a non-image response.", 502);
    }

    const headers = new Headers();
    headers.set("Content-Type", contentType);
    headers.set("Cache-Control", "public, max-age=3600");
    const contentLength = upstream.headers.get("content-length");
    if (contentLength) headers.set("Content-Length", contentLength);

    return new Response(upstream.body, {
      status: 200,
      headers,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return errorResponse("Screenshot timed out after 60 seconds.", 504);
    }
    return errorResponse("Could not reach the screenshot service.", 503);
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url")?.trim() || "";
  if (!url) {
    return errorResponse("URL is required.", 400);
  }
  const fullPage = parseFullPage(searchParams.get("full"));
  return handleScreenshot(request, url, fullPage);
}
