// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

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
const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const LANG_NAME_MAP: Record<string, string> = {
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

    const responseLanguage =
      (typeof lang === 'string' && LANG_NAME_MAP[lang]) || 'the same language as the user prompt';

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

// Structured Islamic Research Assistant (distinguishes verified primary quotes from explanation and displays scholarly differences)
app.post('/api/islamic-research', async (req, res) => {
  try {
    const { query, madhhab, domainFocus, lang } = req.body || {};
    if (!query || typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({ error: 'Research query is required' });
    }
    if (!apiKey) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
    }

    const responseLanguage =
      (typeof lang === 'string' && LANG_NAME_MAP[lang]) || 'Arabic (العربية)';

    const systemInstruction = `You are a rigorous Islamic Academic Research Assistant inside MUSLIM OS.
User preference:
- Language: ${responseLanguage}
- Selected Madhhab focus: ${typeof madhhab === 'string' ? madhhab : 'general (comparative across the recognized schools)'}
- Topic scope: ${typeof domainFocus === 'string' ? domainFocus : 'all Islamic sciences'}

CRITICAL EPISTEMIC RULES (STRICT):
1. NEVER fabricate Quranic verses, hadith texts, chains, hadith gradings, book titles, authors, volume/page numbers, or false claims of scholarly consensus (الإجماع).
2. If you do not know an exact page or volume number from a printed edition with certainty, omit page numbers and cite only the verified book title, author, chapter/section name, or surah:ayah / book-chapter name.
3. Explicitly separate direct textual quotations ("verifiedQuotes") from your own explanatory synthesis ("directAnswer").
4. When a jurisprudential, creedal, or Quranic-science issue has authentic scholarly disagreement (الخلاف المعتبر), present the main positions neutrally with their leading scholars/schools in "scholarlyDisagreement".
5. Add a transparent scholarly caution ("verificationCaveat") advising the student to verify exact wording in primary editions and consult qualified scholars for binding personal fatwas.
6. Reply in valid JSON matching the requested schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query.trim().slice(0, 1500),
      config: {
        systemInstruction,
        temperature: 0.2,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'object',
          properties: {
            directAnswer: { type: 'string' },
            verifiedQuotes: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  quoteText: { type: 'string' },
                  sourceType: { type: 'string' },
                  citation: { type: 'string' },
                },
                required: ['quoteText', 'sourceType', 'citation'],
              },
            },
            scholarlyDisagreement: { type: 'string' },
            references: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  bookTitle: { type: 'string' },
                  author: { type: 'string' },
                  chapterOrNote: { type: 'string' },
                },
                required: ['bookTitle', 'author', 'chapterOrNote'],
              },
            },
            verificationCaveat: { type: 'string' },
          },
          required: ['directAnswer', 'verifiedQuotes', 'scholarlyDisagreement', 'references', 'verificationCaveat'],
        },
      },
    });

    const rawText = response.text?.trim() || '';
    if (!rawText) {
      return res.status(502).json({ error: 'Empty response returned from research engine.' });
    }

    let parsed: any;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = {
        directAnswer: rawText,
        verifiedQuotes: [],
        scholarlyDisagreement: '',
        references: [],
        verificationCaveat: 'يرجى مراجعة النصوص والأسانيد في أمهات الكتب المحققة.',
      };
    }

    return res.json({ research: parsed });
  } catch (error: any) {
    console.error('Islamic Research Interaction Error:', error);
    return res.status(500).json({
      error: error?.message || 'Failed to complete Islamic research request',
    });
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
