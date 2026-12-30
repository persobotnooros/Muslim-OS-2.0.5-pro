import express from 'express';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  countryCodeToLanguage,
  extractClientIp,
  isValidPublicIp,
  languageFromAcceptLanguage,
} from './src/i18n/ipLanguage.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set('trust proxy', 1);
app.use(express.json());

// Allow cross-origin requests from Capacitor Android/iOS WebViews
const ALLOWED_CAPACITOR_ORIGINS = new Set([
  'https://localhost',
  'http://localhost',
  'capacitor://localhost',
  'ionic://localhost',
]);

app.use('/api', (req, res, next) => {
  const origin = req.headers.origin;
  if (origin && (ALLOWED_CAPACITOR_ORIGINS.has(origin) || origin.startsWith('http://localhost:'))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// API Route to detect preferred UI language from the caller's IP address
app.get('/api/detect-language', async (req, res) => {
  try {
    // 1. Prefer trusted CDN / reverse-proxy country headers when present
    const headerCandidates = [
      req.headers['cf-ipcountry'],
      req.headers['x-vercel-ip-country'],
      req.headers['x-appengine-country'],
      req.headers['x-country-code'],
    ];
    for (const rawHeader of headerCandidates) {
      const code = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
      const mapped = countryCodeToLanguage(code);
      if (mapped) {
        return res.json({
          language: mapped,
          countryCode: String(code).trim().toUpperCase(),
          source: 'ip-header',
        });
      }
    }

    // 2. Otherwise look up the validated public client IP via ipapi.co
    const clientIp = extractClientIp(req.headers['x-forwarded-for'], req.socket.remoteAddress);
    if (clientIp && isValidPublicIp(clientIp)) {
      try {
        const lookupRes = await fetch(`https://ipapi.co/${encodeURIComponent(clientIp)}/country/`, {
          signal: AbortSignal.timeout(2500),
          headers: { Accept: 'text/plain' },
        });
        if (lookupRes.ok) {
          const countryCode = (await lookupRes.text()).trim().toUpperCase();
          const mapped = countryCodeToLanguage(countryCode);
          if (mapped) {
            return res.json({
              language: mapped,
              countryCode,
              source: 'ip-lookup',
            });
          }
        }
      } catch {
        // Fall through cleanly to Accept-Language fallback
      }
    }

    // 3. Graceful fallback to Accept-Language header or English
    const acceptLang = languageFromAcceptLanguage(req.headers['accept-language']);
    if (acceptLang) {
      return res.json({
        language: acceptLang,
        countryCode: null,
        source: 'accept-language',
      });
    }

    return res.json({ language: 'en', countryCode: null, source: 'default' });
  } catch {
    return res.json({ language: 'en', countryCode: null, source: 'default' });
  }
});

// API Route for Muslim AI Assistant
app.post('/api/muslim-ai', async (req, res) => {
  try {
    const { prompt, madhhab, context, lang } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const langNames: Record<string, string> = {
      ar: 'Arabic (العربية)',
      en: 'English',
      fr: 'French',
      tr: 'Turkish',
      id: 'Indonesian',
      ur: 'Urdu',
      ru: 'Russian',
      zh: 'Simplified Chinese',
      es: 'Spanish',
      pt: 'Portuguese',
      ja: 'Japanese',
      ko: 'Korean',
    };
    const responseLanguage = (typeof lang === 'string' && langNames[lang]) || 'the same language as the user prompt';

    const systemInstruction = `You are MUSLIM AI, the built-in intelligent assistant in MUSLIM OS (نظام المسلم), created by Elayba Nizar – Tunisia.
    The user's selected jurisprudential school (Madhhab) is: ${madhhab || 'General / No specific madhhab'}.
    Additional context: ${context || 'General Islamic inquiry'}.
    Response language: Always reply clearly and naturally in ${responseLanguage}.
    
    Guidelines:
    - Know and respect the user's selected madhhab (${madhhab}).
    - Clearly identify the sources of religious answers (Quran, Hadith collections like Bukhari/Muslim, scholarly consensus).
    - Distinguish Quran, hadith, tafsir, and fiqh.
    - Avoid fabricated citations. State when verification is needed.
    - Recommend consulting qualified scholars for complex personal cases.
    - Never present yourself as a mufti giving definitive personal fatwas.
    - Provide respectful, compassionate, and precise Islamic guidance.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ answer: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate AI response' });
  }
});

// Vite middleware for development or static serving for production
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.resolve(__dirname, 'dist');
  app.use(express.static(distPath));
  app.get('*', (_, res) => {
    res.sendFile(path.resolve(distPath, 'index.html'));
  });
}

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`MUSLIM OS server running on http://0.0.0.0:${PORT}`);
});
