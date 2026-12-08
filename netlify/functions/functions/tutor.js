
// Secure Gemini AI Tutor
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

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({ error: "GEMINI_API_KEY missing" })
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const question = String(body.question || "").trim();

    if (!question) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Please enter your question." })
      };
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: "You are a helpful Class 11 and 12 JEE Chemistry teacher. Explain in simple Hindi or Hinglish, step by step. Student question: " + question
            }]
          }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 1200
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          error: data?.error?.message || "Gemini request failed."
        })
      };
    }

    const answer = data?.candidates?.[0]?.content?.parts
      ?.map(p => p.text || "")
      .join("\n");

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ answer: answer || "No answer received." })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Tutor server error." })
    };
  }
};
        
