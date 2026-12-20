import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { extractPage } from "@/lib/extract";
import { getModel, getOpenAIClient } from "@/lib/openai";
import { buildMessages } from "@/lib/prompts";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { generateRequestSchema } from "@/lib/schema";
import { fetchHtmlSafe } from "@/lib/ssrf";

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return errorResponse(
      "Too many requests from this IP. Please wait a few minutes and try again (about 10 generations per 10 minutes).",
      429
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return errorResponse("Invalid JSON body.", 400);
  }

  let data;
  try {
    data = generateRequestSchema.parse(json);
  } catch (error) {
    if (error instanceof ZodError) {
      const message = error.issues.map((issue) => issue.message).join("; ");
      return errorResponse(message || "Invalid request.", 400);
    }
    return errorResponse("Invalid request.", 400);
  }

  if (data.mode === "custom" && !data.customGoal.trim()) {
    return errorResponse(
      "Describe your custom goal so we can tailor the prompt.",
      400
    );
  }

  let fetchNotice: string | null = null;
  let page;

  try {
    const fetched = await fetchHtmlSafe(data.url);
    page = extractPage(fetched.html, fetched.finalUrl);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not fetch that URL.";

    const hardFail =
      /private|local network|metadata|blocked address|Only http|Invalid URL|hostname resolves|not allowed|did not return HTML|too large/i.test(
        message
      );

    if (hardFail) {
      return errorResponse(message, 400);
    }

    // Soft-fail for blocked hosts, timeouts, HTTP errors: still generate a best-effort prompt
    fetchNotice = message;
    page = extractPage(
      `<html><head><title>${data.url}</title></head><body></body></html>`,
      data.url
    );
    page.warnings.push(
      `Fetch issue: ${message}. Generated from URL and any available fallback signals.`
    );
  }

  const notices = [
    ...(fetchNotice ? [fetchNotice] : []),
    ...page.warnings.filter(
      (warning) => !/Very little HTML content was found/i.test(warning)
    ),
  ];

  try {
    const client = getOpenAIClient();
    const { system, user } = buildMessages({
      mode: data.mode,
      targetTool: data.targetTool,
      language: data.language,
      customGoal: data.customGoal,
      page,
    });

    if (data.stream) {
      const stream = await client.chat.completions.create({
        model: getModel(),
        stream: true,
        temperature: 0.4,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      });

      const encoder = new TextEncoder();
      const readable = new ReadableStream({
        async start(controller) {
          const send = (payload: unknown) => {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify(payload)}\n\n`)
            );
          };

          send({
            type: "meta",
            notices,
            page: {
              title: page.title,
              url: page.url,
              stats: page.stats,
            },
          });

          try {
            for await (const chunk of stream) {
              const delta = chunk.choices[0]?.delta?.content;
              if (delta) send({ type: "token", text: delta });
            }
            send({ type: "done" });
          } catch {
            send({
              type: "error",
              error: "Generation failed while streaming. Please try again.",
            });
          } finally {
            controller.close();
          }
        },
      });

      return new Response(readable, {
        headers: {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
        },
      });
    }

    const completion = await client.chat.completions.create({
      model: getModel(),
      temperature: 0.4,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    });

    const prompt = completion.choices[0]?.message?.content?.trim() || "";
    if (!prompt) {
      return errorResponse("The model returned an empty prompt. Please try again.", 502);
    }

    return NextResponse.json({
      prompt,
      notices,
      page: {
        title: page.title,
        url: page.url,
        stats: page.stats,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Prompt generation failed.";
    if (message.includes("OPENAI_API_KEY")) {
      return errorResponse(message, 503);
    }
    return errorResponse(
      "Prompt generation failed. Please try again in a moment.",
      502
    );
  }
}
