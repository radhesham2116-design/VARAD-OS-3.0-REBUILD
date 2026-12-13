// Deploy with Supabase CLI. Set OPENAI_API_KEY as a Supabase secret.
// The key must never be placed in browser code.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors() });
  try {
    const { message, context = "" } = await req.json();
    if (!message || typeof message !== "string") {
      return new Response(JSON.stringify({ error: "Message is required." }), { status: 400, headers: jsonHeaders() });
    }
    const key = Deno.env.get("OPENAI_API_KEY");
    if (!key) return new Response(JSON.stringify({ error: "Server AI key is not configured." }), { status: 503, headers: jsonHeaders() });
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: Deno.env.get("OPENAI_MODEL") || "gpt-4.1-mini",
        instructions: `You are VARAD.OS assistant. Help with CA Foundation and film/story work. Be accurate, concise, age-appropriate. Context: ${context}`,
        input: message
      })
    });
    const data = await response.json();
    if (!response.ok) return new Response(JSON.stringify({ error: data.error?.message || "AI provider request failed." }), { status: response.status, headers: jsonHeaders() });
    const reply = data.output_text || "No text response returned.";
    return new Response(JSON.stringify({ reply }), { headers: jsonHeaders() });
  } catch (_e) {
    return new Response(JSON.stringify({ error: "Invalid request or server error." }), { status: 500, headers: jsonHeaders() });
  }
});
function cors(){ return { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" }; }
function jsonHeaders(){ return { ...cors(), "Content-Type": "application/json" }; }
