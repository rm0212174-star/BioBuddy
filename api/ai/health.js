/**
 * Serverless Handler for GET /api/health (Vercel / Netlify compatible)
 */
module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'METHOD_NOT_ALLOWED' });
  }

  const rawKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  const isConfigured = Boolean(rawKey && !rawKey.startsWith('your_') && rawKey.length > 10);
  const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash';

  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Access-Control-Allow-Origin', '*');

  return res.status(200).json({
    status: 'ok',
    service: 'BioBuddy AI Scientific Assistant Server',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    geminiConfigured: isConfigured,
    model: model
  });
};
