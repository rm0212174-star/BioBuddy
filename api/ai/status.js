/**
 * Serverless Handler for GET /api/ai/status (Vercel / Netlify compatible)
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

  return res.status(200).json({
    ok: true,
    configured: isConfigured,
    model: model,
    allowedModels: ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-1.5-pro'],
    rateLimit: {
      maxPerMinute: 15,
      windowSeconds: 60
    },
    message: isConfigured ? 'BioBuddy AI Tutor operational' : 'GEMINI_API_KEY not configured on server'
  });
};
