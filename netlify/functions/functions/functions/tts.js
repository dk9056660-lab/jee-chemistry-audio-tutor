
exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  const apiKey = process.env.SARVAM_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({ error: "SARVAM_API_KEY missing" })
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const text = String(body.text || "").trim();

    if (!text) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Text is required" })
      };
    }

    const voice = body.voice === "female" ? "priya" : "shubh";
    const pace = Math.min(1.5, Math.max(0.5, Number(body.pace) || 1));

    const response = await fetch(
      "https://api.sarvam.ai/text-to-speech",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-subscription-key": apiKey
        },
        body: JSON.stringify({
          inputs: [text],
          target_language_code: "hi-IN",
          speaker: voice,
          model: "bulbul:v3",
          pace: pace,
          speech_sample_rate: 22050,
          enable_preprocessing: true
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          error: data?.message || data?.error || "Sarvam TTS failed"
        })
      };
    }

    const audio = data?.audios?.[0];

    if (!audio) {
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ error: "Audio not received" })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ audio })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "TTS server error" })
    };
  }
};
