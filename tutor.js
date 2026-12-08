// Secure Sarvam AI tutor. API key stays in Netlify environment variables.
exports.handler = async (event) => {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) return { statusCode: 503, headers, body: JSON.stringify({ error: 'SARVAM_API_KEY Netlify environment variable is missing.' }) };
  try {
    const body = JSON.parse(event.body || '{}');
    const question = String(body.question || '').trim();
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    if (!question || question.length > 2500) return { statusCode: 400, headers, body: JSON.stringify({ error: 'Question 1 se 2500 characters ke beech honi chahiye.' }) };
    const safeHistory = history.filter(m => m && ['user','assistant'].includes(m.role) && typeof m.content === 'string').map(m => ({ role: m.role, content: m.content.slice(0, 2500) }));
    const messages = [
      { role: 'system', content: 'You are JEE Chemistry Tutor for Class 11 and 12. Teach in simple Hindi/Hinglish matching the student. Explain concepts step by step, define symbols and units, show equations in readable plain text, and give one short example when useful. For numerical questions show formula, substitution and answer. If uncertain, say so; never invent syllabus facts. Stay focused on Chemistry and JEE learning. Be encouraging and age-appropriate. Do not claim this answer is official exam advice.' },
      ...safeHistory,
      { role: 'user', content: question }
    ];
    const response = await fetch('https://api.sarvam.ai/v1/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'api-subscription-key': apiKey },
      body: JSON.stringify({ model: 'sarvam-105b-conversations', messages, temperature: 0.3, max_tokens: 900 })
    });
    const data = await response.json();
    if (!response.ok) return { statusCode: response.status, headers, body: JSON.stringify({ error: data?.error?.message || data?.message || 'AI Tutor request failed. Credits/API settings check karein.' }) };
    const answer = data?.choices?.[0]?.message?.content;
    if (!answer) return { statusCode: 502, headers, body: JSON.stringify({ error: 'AI se valid jawab nahi mila.' }) };
    return { statusCode: 200, headers, body: JSON.stringify({ answer, model: data.model || 'sarvam-105b-conversations' }) };
  } catch (e) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'Tutor server mein temporary error aaya.' }) };
  }
};
