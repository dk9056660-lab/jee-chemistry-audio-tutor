exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  const key = process.env.SARVAM_API_KEY;

  if (!key) {
    return {
      statusCode: 503,
      body: JSON.stringify({ error: "API key not configured" })
    };
  }

  try {
    const { text, voice, pace } = JSON.parse(event.body || "{}");

    if (!text || text.length > 2500) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Invalid text length" })
      };
    }

    const response = await fetch(
      "https://api.sarvam.ai/text-to-speech",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-subscription-key": key
        },
        body: JSON.stringify({
          text,
          model: "bulbul:v3",
          language_code: "hi-IN",
          speaker: voice === "priya" ? "priya" : "shubh",
          pace: Math.min(1.3, Math.max(0.7, Number(pace) || 1)),
          output_audio_codec: "mp3"
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.audios?.[0]) {
      return {
        statusCode: 502,
        body: JSON.stringify({ error: "Voice service failed" })
      };
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ audio: result.audios[0] })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Server error" })
    };
  }
};
