module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY fehlt in den Vercel Environment Variables.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const requestedModel = String(body?.model || '');
    const payload = body?.payload;

    if (!payload) {
      return res.status(400).json({ error: 'Payload fehlt.' });
    }

    // Automatische Zuordnung auf die aktuellen Gemini-Modelle (Stimme vs. Text/Analyse)
    const isTts =
      requestedModel.toLowerCase().includes('tts') ||
      payload?.generationConfig?.responseModalities?.includes('AUDIO');

    const model = isTts ? 'gemini-3.8-flash-tts' : 'gemini-3.5-flash-lite';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const geminiRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const text = await geminiRes.text();
    res.setHeader('Content-Type', 'application/json');
    return res.status(geminiRes.status).send(text);
  } catch (err) {
    return res.status(500).json({ error: 'Fehler bei der Gemini-Anfrage', details: err.message });
  }
};
