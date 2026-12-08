// Netlify Function: keeps the Sarvam API key on the server.
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Method not allowed" }) };
  }
  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return { statusCode: 503, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "SARVAM_API_KEY is not configured in Netlify environment variables." }) };
  }
  try {
    const body = JSON.parse(event.body || "{}");
    const text = String(body.text || "").trim();
    const speaker = body.voice === "priya" ? "priya" : "shubh";
    const pace = Math.min(1.3, Math.max(0.7, Number(body.pace) || 1));
    if (!text || text.length > 2500) {
      return { statusCode: 400, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Text must contain 1–2500 characters per audio request." }) };
    }
    const response = await fetch("https://api.sarvam.ai/text-to-speech", {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-subscription-key": apiKey },
      body: JSON.stringify({
        text,
        target_language_code: "hi-IN",
        language_code: "hi-IN",
        model: "bulbul:v3",
        speaker,
        pace,
        output_audio_codec: "mp3"
      })
    });
    const result = await response.json();
    if (!response.ok) {
      return { statusCode: response.status, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: result?.error?.message || result?.message || "Sarvam AI request failed." }) };
    }
    if (!result.audios || !result.audios[0]) {
      return { statusCode: 502, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "No audio was returned by the voice service." }) };
    }
    return { statusCode: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify({ audio: result.audios[0], speaker }) };
  } catch (error) {
    return { statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Unexpected server error while creating audio." }) };
  }
};
