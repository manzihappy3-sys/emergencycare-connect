import { NextResponse } from "next/server";
import { z } from "zod";
import { AI_SYSTEM_PROMPT, buildSafeFallbackResponse, hasRedFlagSymptoms } from "@/lib/ai/system-prompt";
import { checkRateLimit } from "@/lib/security/rate-limit";

const assistantSchema = z.object({
  message: z.string().trim().min(1, "Message is required").max(1500),
  language: z.enum(["en", "rw", "fr"]).default("rw"),
  history: z
    .array(
      z.object({
        sender: z.enum(["user", "assistant"]),
        text: z.string().max(2000),
      })
    )
    .max(10)
    .optional()
    .default([]),
});

async function resolveWorkingModel(apiKey: string): Promise<string | null> {
  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models", {
      headers: { "x-goog-api-key": apiKey },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const models = (json.models ?? []) as Array<{
      name: string;
      supportedGenerationMethods?: string[];
    }>;
    const usable = models.filter((m) => m.supportedGenerationMethods?.includes("generateContent"));
    const preferred =
      usable.find((m) => m.name.includes("flash") && !m.name.includes("tts") && !m.name.includes("image")) ??
      usable[0];
    return preferred ? preferred.name.replace(/^models\//, "") : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "local";
    if (!checkRateLimit(`assistant:${ip}`, 20, 60_000)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment before sending another message." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = assistantSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid message" },
        { status: 400 }
      );
    }

    const { message, language, history } = parsed.data;
    const urgent = hasRedFlagSymptoms(message);
    const apiKey = process.env.AI_API_KEY?.trim();

    if (!apiKey) {
      const fallback = buildSafeFallbackResponse(message, language);
      return NextResponse.json({
        reply: fallback.reply,
        urgent: fallback.urgent,
        mode: "demo_fallback",
      });
    }

    const langInstruction =
      language === "rw"
        ? "Respond in clear, natural Kinyarwanda."
        : language === "fr"
        ? "Respond in clear, natural French."
        : "Respond in clear, natural English.";

    const contents = [
      ...history.map((m) => ({
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const requestBody = JSON.stringify({
      systemInstruction: {
        parts: [{ text: `${AI_SYSTEM_PROMPT}\n\n${langInstruction}` }],
      },
      contents,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 600,
      },
    });

    let model = "gemini-2.5-flash";
    let geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: requestBody,
      }
    );

    if (geminiRes.status === 404) {
      const discovered = await resolveWorkingModel(apiKey);
      if (discovered) {
        model = discovered;
        geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": apiKey,
            },
            body: requestBody,
          }
        );
      }
    }

    if (!geminiRes.ok) {
      const errBody = await geminiRes.text();
      console.error("Gemini API error:", geminiRes.status, model, errBody);
      const fallback = buildSafeFallbackResponse(message, language);
      return NextResponse.json({
        reply: fallback.reply.replace(
          /\[Demo Mode:[\s\S]*?\]|\[Mode Démo :[\s\S]*?\]/,
          language === "rw"
            ? `[Icyitonderwa: AI API yagaruye ikibazo (${geminiRes.status}). Reba muri terminal ya VS Code impamvu.]`
            : `[Note: Live AI service returned HTTP ${geminiRes.status}. Check VS Code terminal logs.]`
        ),
        urgent: fallback.urgent,
        mode: "fallback_after_error",
      });
    }

    const data = await geminiRes.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      buildSafeFallbackResponse(message, language).reply;

    return NextResponse.json({
      reply,
      urgent,
      mode: "live_ai",
      model,
    });
  } catch {
    return NextResponse.json({ error: "Unable to process your request right now." }, { status: 500 });
  }
}
