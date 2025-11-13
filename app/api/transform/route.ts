import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { text, style, targetLanguage } = body;

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json({ error: "No text provided" }, { status: 400 });
    }

    // Day-1 placeholder output (safe)
    const sample = {
      ok: true,
      inputPreview: text.slice(0, 200),
      style,
      targetLanguage,
      explanation: "[SAMPLE] Replace OPENAI_API_KEY and LINGO_API_KEY to enable real transforms.",
      bullets: ["Key idea 1", "Key idea 2"],
    };

    return NextResponse.json(sample);
  } catch (err) {
    console.error("transform error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
