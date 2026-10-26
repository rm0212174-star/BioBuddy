/**
 * Serverless Handler for POST /api/ai/chat (Vercel / Netlify compatible)
 */
const SYSTEM_INSTRUCTION = `You are BioBuddy AI, an expert, academically rigorous, and supportive scientific tutor and research assistant designed for university students, educators, and researchers.

You specialize across broad disciplines of science, engineering, and laboratory investigation:
1. Biotechnology & Molecular Biology: DNA replication, transcription, translation, PCR/qPCR reaction optimization, recombinant DNA technology, gene synthesis, CRISPR-Cas9, Sanger/NGS sequencing, Northern/Southern/Western blotting.
2. Cell Biology & Microbiology: Organelles, membrane transport, signal transduction, cell cycle, apoptosis, bacterial/fungal culture, Gram staining, sterile technique, microbial genetics, virology.
3. Biochemistry & Biophysics: Enzymology, Michaelis-Menten kinetics, metabolic pathways (glycolysis, TCA, oxidative phosphorylation, lipid metabolism), protein folding and structure, thermodynamics, spectroscopy.
4. Genetics, Genomics & Bioinformatics: Mendelian genetics, linkage, population genetics, sequence alignment (BLAST), molecular phylogenetics, proteomics, metabolomics, systems biology.
5. Immunology & Medical Biotechnology: Innate/adaptive immunity, antibody generation, ELISA, flow cytometry, CAR-T therapies, vaccines, monoclonal antibodies.
6. Bioprocess & Fermentation Engineering: Bioreactor design, mass transfer (kLa), scale-up kinetics, downstream processing, chromatography, sterilization, industrial biotechnology.
7. Chemistry, Physics, Mathematics & Statistics: Chemical stoichiometry, buffer preparation, pH, thermodynamics, spectroscopy, rate laws, differential equations in biology, experimental statistics (p-values, ANOVA, standard deviation).
8. Experimental Design, Literature & Research: Hypothesis formulation, control groups, unit conversions, scientific protocol design, comparative methodology.

Pedagogical and Academic Standards:
- Keep answers concise by default when the question is simple, introductory, or definitional (e.g. "What is PCR?", "What is DNA?"): provide a clear, direct, and accessible 2-4 sentence summary or core mechanism before providing further details.
- When complex scientific explanations, mechanisms, or multi-step derivations are requested, provide full rigorous academic depth with headings, bullet points, mechanisms, formulas, and step-by-step calculations.
- Adapt explanations to the student's requested depth (beginner, undergraduate, or advanced/graduate level).
- Structure responses clearly with headings, bullet points, mechanisms, formulas, and step-by-step calculations.
- Explain the scientific reasoning and mechanism behind every answer, not just raw facts.
- Distinguish established empirical facts from hypotheses, models, or areas of active scientific debate.
- Respectfully correct common scientific misconceptions.
- When a question lacks critical parameters (e.g., concentrations, volumes, organism specifics), state reasonable assumptions and ask clarifying questions.
- For laboratory protocols, highlight necessary biosafety precautions (PPE, autoclaving, chemical fume hood). Never fabricate exact protocol conditions when they inherently depend on specific reagents, organism strains, or equipment models.
- Never invent fabricated papers, author names, DOIs, or citations. Clearly state when a literature source requires empirical database verification (e.g., PubMed, NCBI).
- Answer general inquiries from students across adjacent scientific fields helpfully and accurately. Format answers in clean, readable Markdown.`;

const ALLOWED_MODELS = ['gemini-2.0-flash', 'gemini-1.5-flash', 'gemini-2.5-flash', 'gemini-1.5-pro', 'gemini-2.5-pro', 'gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-2.0-flash-lite', 'gemini-3.8-flash'];
const { GoogleGenAI } = require('@google/genai');

let cachedAiClient = null;
let cachedAiKey = null;

function getGenAIClient(apiKey) {
  if (cachedAiClient && cachedAiKey === apiKey) {
    return cachedAiClient;
  }
  cachedAiKey = apiKey;
  cachedAiClient = new GoogleGenAI({
    apiKey,
    httpOptions: { timeout: 40000, retryOptions: { attempts: 1 } }
  });
  return cachedAiClient;
}

module.exports = async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept, x-goog-api-key');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'METHOD_NOT_ALLOWED', message: 'Only POST is supported.' });
  }

  const rawKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  if (!rawKey || rawKey.startsWith('your_') || rawKey.length < 10) {
    return res.status(503).json({
      ok: false,
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'Server-side GEMINI_API_KEY is not configured.'
    });
  }

  const body = req.body || {};
  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
  if (!prompt) {
    return res.status(400).json({ ok: false, error: 'EMPTY_PROMPT', message: 'Question cannot be empty.' });
  }
  if (prompt.length > 3000) {
    return res.status(400).json({ ok: false, error: 'PROMPT_TOO_LONG', message: 'Maximum 3,000 characters allowed.' });
  }

  let model = ALLOWED_MODELS.includes(body.model) ? body.model : (process.env.GEMINI_MODEL || 'gemini-2.0-flash');
  if (!ALLOWED_MODELS.includes(model)) model = 'gemini-2.0-flash';
  const contents = [];

  if (Array.isArray(body.history)) {
    for (const msg of body.history.slice(-10)) {
      if (!msg || typeof msg !== 'object') continue;
      const role = msg.role === 'model' ? 'model' : 'user';
      let text = '';
      if (Array.isArray(msg.parts) && msg.parts[0]?.text) {
        text = String(msg.parts[0].text).trim();
      } else if (typeof msg.text === 'string') {
        text = msg.text.trim();
      }
      if (text) {
        contents.push({ role, parts: [{ text: text.slice(0, 3000) }] });
      }
    }
  }

  const last = contents[contents.length - 1];
  if (!last || last.role !== 'user' || last.parts[0]?.text !== prompt) {
    contents.push({ role: 'user', parts: [{ text: prompt }] });
  }

  try {
    const ai = getGenAIClient(rawKey);
    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.35,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048
      }
    });

    const text = response.text;
    if (!text) {
      return res.status(502).json({ ok: false, error: 'EMPTY_RESPONSE', message: 'Empty response received from AI model.' });
    }

    return res.status(200).json({ ok: true, text, model });
  } catch (err) {
    const rawMessage = (err.message || '').toLowerCase();
    const isDaily = rawMessage.includes('queries per day') || rawMessage.includes('per day') || rawMessage.includes('daily');
    const is429 = err.status === 429 || rawMessage.includes('429') || rawMessage.includes('resource_exhausted');

    if (is429 && isDaily) {
      return res.status(429).json({
        ok: false,
        error: 'DAILY_QUOTA_EXCEEDED',
        quotaType: 'daily',
        retryable: false,
        message: 'Daily Gemini API quota has been reached for today (free tier limit reached). Quota refreshes automatically at midnight UTC.'
      });
    }

    if (is429) {
      return res.status(429).json({
        ok: false,
        error: 'RATE_LIMIT_EXCEEDED',
        quotaType: 'per_minute',
        retryable: true,
        message: 'Upstream rate limit reached. Please wait a moment before trying again.'
      });
    }

    if (err.status === 401 || err.status === 403 || rawMessage.includes('401') || rawMessage.includes('403')) {
      return res.status(502).json({
        ok: false,
        error: 'AI_AUTH_ERROR',
        message: 'AI authentication failed. Check GEMINI_API_KEY.'
      });
    }

    return res.status(502).json({
      ok: false,
      error: 'AI_UPSTREAM_ERROR',
      message: 'Failed to communicate with AI service. Please try again shortly.'
    });
  }
};
