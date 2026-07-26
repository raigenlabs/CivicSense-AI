/**
 * CivicSense AI - Translation Agent
 * Translates simplified policy summary & text into target Indian regional languages (Hindi, Marathi, Gujarati, Tamil, Telugu)
 * Always receives simplified text from Policy Agent, never raw legal text
 */

import { GoogleGenAI } from '@google/genai';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
  });
}

const LANGUAGE_NAMES: Record<string, string> = {
  hi: 'Hindi (हिंदी)',
  mr: 'Marathi (मराठी)',
  gu: 'Gujarati (ગુજરાતી)',
  ta: 'Tamil (தமிழ்)',
  te: 'Telugu (తెలుగు)',
  en: 'English'
};

export async function translateSimplifiedText(simplifiedText: string, targetLangCode: string): Promise<string> {
  if (!targetLangCode || targetLangCode === 'en') {
    return simplifiedText;
  }

  const langName = LANGUAGE_NAMES[targetLangCode] || 'Hindi';
  const ai = getGeminiClient();

  if (!ai) {
    return `[${langName} Translation Placeholder]: ${simplifiedText}`;
  }

  try {
    const prompt = `Translate the following simplified government policy text into fluent, natural ${langName}.

CRITICAL FORMATTING INSTRUCTIONS:
Do NOT use markdown formatting under any circumstances.
- Do NOT use headings (#, ##, ###).
- Do NOT use bold (**text**) or italics (*text*).
- Do NOT use markdown bullet points starting with * or -. Use clean short sentences.
- Do NOT use tables or code blocks.
- Preserve key monetary amounts accurately.

Text to translate:
"${simplifiedText}"`;

    let text = '';
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt
      });
      text = response.text || '';
    } catch {
      const fallback = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt
      });
      text = fallback.text || '';
    }

    return text || simplifiedText;
  } catch {
    console.warn('TranslationAgent rate limited, returning original text.');
    return simplifiedText;
  }
}
