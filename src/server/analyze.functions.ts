import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const inputSchema = z.object({
  inputType: z.enum(["text", "url", "screenshot", "seller", "voice"]),
  text: z.string().max(8000).optional(),
  url: z.string().max(2000).optional(),
  filePath: z.string().max(500).optional(),
  title: z.string().max(200).optional(),
});

type AnalysisResult = {
  scam_probability: number;
  risk_level: "safe" | "caution" | "suspicious" | "dangerous";
  confidence: number;
  red_flags: string[];
  recommendations: string[];
  explanation: string;
};

const SYSTEM_PROMPT = `You are ScamShield AI, an expert fraud-detection analyst specialized in Pakistani online marketplaces (OLX, Facebook Marketplace, Instagram Shops, WhatsApp sellers, Daraz). 
Analyze the input for scam indicators. Consider: unrealistic prices, urgency/pressure tactics, vague descriptions, advance-payment requests, fake delivery offers, suspicious account patterns, manipulated images, common Pakistani scam scripts (jazzcash advance, fake army personnel, COD scam, etc.).
Return ONLY a JSON object via the tool call.`;

function levelFromScore(s: number): AnalysisResult["risk_level"] {
  if (s <= 25) return "safe";
  if (s <= 50) return "caution";
  if (s <= 75) return "suspicious";
  return "dangerous";
}

async function callGemini(parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }>): Promise<AnalysisResult> {
  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) throw new Error("AI not configured");

  const tool = {
    type: "function" as const,
    function: {
      name: "report_scam_analysis",
      description: "Return scam analysis result.",
      parameters: {
        type: "object",
        properties: {
          scam_probability: { type: "number", minimum: 0, maximum: 100 },
          confidence: { type: "number", minimum: 0, maximum: 100 },
          red_flags: { type: "array", items: { type: "string" }, maxItems: 8 },
          recommendations: { type: "array", items: { type: "string" }, maxItems: 6 },
          explanation: { type: "string" },
        },
        required: ["scam_probability", "confidence", "red_flags", "recommendations", "explanation"],
        additionalProperties: false,
      },
    },
  };

  const userContent = parts.map((p) => {
    if (p.text) return { type: "text", text: p.text };
    if (p.inline_data) return { type: "image_url", image_url: { url: `data:${p.inline_data.mime_type};base64,${p.inline_data.data}` } };
    return null;
  }).filter(Boolean);

  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: "google/gemini-2.5-flash",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userContent },
      ],
      tools: [tool],
      tool_choice: { type: "function", function: { name: "report_scam_analysis" } },
    }),
  });

  if (!res.ok) {
    if (res.status === 429) throw new Error("Rate limit exceeded. Please try again in a moment.");
    if (res.status === 402) throw new Error("AI credits exhausted. Please add credits in workspace settings.");
    throw new Error(`AI gateway error ${res.status}`);
  }

  const json = await res.json();
  const call = json.choices?.[0]?.message?.tool_calls?.[0];
  if (!call?.function?.arguments) throw new Error("Invalid AI response");
  const parsed = JSON.parse(call.function.arguments);
  const score = Math.round(parsed.scam_probability ?? 0);
  return {
    scam_probability: score,
    risk_level: levelFromScore(score),
    confidence: Math.round(parsed.confidence ?? 0),
    red_flags: parsed.red_flags ?? [],
    recommendations: parsed.recommendations ?? [],
    explanation: parsed.explanation ?? "",
  };
}

export const runAnalysis = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { userId } = context;

    let parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [];
    let title = data.title || "";

    if (data.inputType === "text" || data.inputType === "url" || data.inputType === "seller") {
      const label = data.inputType === "url" ? "Listing URL" : data.inputType === "seller" ? "Seller profile/handle" : "Listing text";
      const body = data.text || data.url || "";
      if (!body.trim()) throw new Error("Empty input");
      parts.push({ text: `${label}:\n${body}\n\nAnalyze for scam indicators.` });
      if (!title) title = body.slice(0, 80);
    } else if (data.inputType === "screenshot" || data.inputType === "voice") {
      if (!data.filePath) throw new Error("File required");
      const { data: fileData, error } = await supabaseAdmin.storage.from("scam-uploads").download(data.filePath);
      if (error || !fileData) throw new Error("Could not read uploaded file");
      const arr = new Uint8Array(await fileData.arrayBuffer());
      let bin = "";
      for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
      const b64 = btoa(bin);
      const mime = fileData.type || (data.inputType === "voice" ? "audio/webm" : "image/png");
      const prompt = data.inputType === "voice"
        ? "Transcribe this voice recording (likely a scam call in English/Urdu/Roman Urdu). Then analyze for scam indicators like pressure tactics, payment demands, impersonation, OTP requests."
        : "This is a screenshot of a marketplace listing or chat. OCR the content and analyze for scam indicators.";
      parts.push({ text: prompt });
      parts.push({ inline_data: { mime_type: mime, data: b64 } });
      if (!title) title = data.inputType === "voice" ? "Voice analysis" : "Screenshot analysis";
    }

    const result = await callGemini(parts);

    const { data: row, error: insertErr } = await supabaseAdmin
      .from("analyses")
      .insert({
        user_id: userId,
        input_type: data.inputType,
        input_text: data.text ?? null,
        input_url: data.url ?? null,
        input_file_path: data.filePath ?? null,
        title: title.slice(0, 200),
        scam_score: result.scam_probability,
        risk_level: result.risk_level,
        confidence: result.confidence,
        red_flags: result.red_flags,
        recommendations: result.recommendations,
        explanation: result.explanation,
        raw_response: result as never,
      })
      .select()
      .single();

    if (insertErr) throw new Error(insertErr.message);
    return { id: row.id, ...result };
  });
