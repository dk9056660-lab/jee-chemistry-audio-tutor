// Secure Gemini tutor. GEMINI_API_KEY stays in Netlify environment variables.
exports.handler = async (event) => {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  const apiKey = process.env.GEMINI_API_KEY;
  const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  if (!apiKey) return { statusCode: 503, headers, body: JSON.stringify({ error: 'GEMINI_API_KEY Netlify environment variable missing hai.' }) };
  try {
    const body = JSON.parse(event.body || '{}');
    const question = String(body.question || '').trim();
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    if (!question || question.length > 4000) return { statusCode: 400, headers, body: JSON.stringify({ error: 'Sawal 1 se 4000 characters ka hona chahiye.' }) };
    const system = 'You are a patient JEE Chemistry tutor for Class 11 and 12. Reply in simple Hindi/Hinglish matching the student. Explain step by step, define symbols and units, show balanced equations, and for numericals show formula, substitution and final answer. Stay focused on chemistry. If uncertain, say so. Do not claim to reproduce official NCERT text. Keep the response age-appropriate.';
    const contents = [];
    for (const m of history) {
      if (!m || !['user','assistant'].includes(m.role) || typeof m.content !== 'string') continue;
      contents.push({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content.slice(0, 2500) }] });
    }
    contents.push({ role: 'user', parts: [{ text: system + '\n\nStudent question: ' + question }] });
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(MODEL) + ':generateContent?key=' + encodeURIComponent(apiKey), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents, generationConfig: { temperature: 0.3, maxOutputTokens: 2048 } })
    });
    const raw = await response.text();
    let data; try { data = JSON.parse(raw); } catch { return { statusCode: 502, headers, body: JSON.stringify({ error: 'Gemini server se valid JSON nahi mila.' }) }; }
    if (!response.ok) {
      const msg = data?.error?.message || 'Gemini request failed. Netlify variable, API access aur quota check karein.';
      return { statusCode: response.status, headers, body: JSON.stringify({ error: msg }) };
    }
    const answer = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('\n').trim();
    if (!answer) return { statusCode: 502, headers, body: JSON.stringify({ error: 'Gemini ne jawab nahi diya. Safety block ya quota ho sakta hai.' }) };
    return { statusCode: 200, headers, body: JSON.stringify({ answer, model: MODEL }) };
  } catch (e) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'Tutor server mein temporary error aaya.' }) };
  }
};
