/**
 * CivicSense AI - Scope Classifier
 * Classifies user chat queries to strictly enforce scope boundaries.
 * 
 * IN-SCOPE:
 * - Government welfare schemes, policies, grants, subsidies, loans, pensions, scholarships.
 * - Scheme eligibility checks, income thresholds, required documents, application steps, deadlines.
 * - Government & civil services: driving license, passport, Aadhaar, PAN card, tax/GST, voter ID, ration card, land records, certificates.
 * - Any legal or official document, notice, circular, court letter, scholarship letter, contract, or verification query.
 * - User profile, saved schemes, or CivicSense platform features.
 * - Casual greetings ("hello", "hi", "how can you help me").
 * 
 * OUT-OF-SCOPE:
 * - Weather, climate, temperature, forecasts.
 * - Sports, entertainment, movies, celebrities, music, fiction, recipes, jokes, poems, creative writing.
 * - Programming code, software development, general math/science/history homework unrelated to government/legal affairs.
 * - General trivia, casual non-civic chat, personal relationship advice.
 * - Politics commentary unrelated to official government policy announcements.
 * 
 * ALWAYS IN-SCOPE:
 * - Messages containing attached files/documents or uploaded text/data.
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

export interface ScopeClassificationResult {
  inScope: boolean;
  isMixed: boolean;
  inScopeQuery: string;
  outOfScopeQuery?: string;
  declineMessage?: string;
}

export const SYSTEM_SCOPE_INSTRUCTION = `You are the CivicSense AI assistant. You only answer questions about: government schemes/policies, eligibility for schemes, required documents, application steps/deadlines, policy comparisons, policy verification/authenticity, translation of scheme information, the user's own CivicSense profile or saved data, and — more broadly — any legal document or official notice the user uploads or asks about (scholarship letters, government circulars, court/legal notices, eligibility certificates, official letters, contracts, or any other formal/legal document), including explaining what it says, summarizing it, verifying its authenticity, or answering questions about its contents. You do not answer questions about any other topic (weather, general knowledge, coding help, personal opinions, current events unrelated to government schemes or legal/official documents, casual chit-chat, etc.), even if you know the answer. If asked something out of scope, briefly and politely decline and redirect the user back to what you can help with — do not attempt to answer the off-topic part first and then redirect.`;

const DEFAULT_DECLINE_MESSAGE = "I can only help with questions about government schemes, eligibility, policies, and official or legal documents here on CivicSense AI. Ask me about a scheme, your eligibility, or upload a document — happy to help with that!";

// Keyword patterns for fast deterministic fallback
const OUT_OF_SCOPE_PATTERNS = [
  'weather', 'forecast', 'temperature', 'rain outside', 'is it raining',
  'tell me a joke', 'write a poem', 'sing a song', 'write a script',
  'python code', 'javascript code', 'coding help', 'programming',
  'cricket match', 'who won the match', 'ipl score', 'movie review',
  'recipe for', 'cook biryani', 'best restaurants', 'solve math',
  'who is president of', 'tell me a story'
];

const IN_SCOPE_PATTERNS = [
  'scheme', 'policy', 'yojana', 'kisan', 'pmay', 'mudra', 'ayushman', 'bharat',
  'scholarship', 'subsidy', 'pension', 'eligibility', 'eligible', 'apply', 'application',
  'document', 'aadhaar', 'passport', 'license', 'licence', 'tax', 'pan', 'voter',
  'ration', 'caste', 'income', 'digilocker', 'notice', 'court', 'circular', 'legal',
  'contract', 'civicsense', 'profile', 'saved', 'benefit', 'government', 'gov',
  'department', 'rti', 'challan', 'epf', 'pf', 'gst', 'nrega', 'mgnrega', 'jan dhan',
  'sukanya', 'suraksha', 'jeevan jyoti', 'atal', 'startup', 'surya ghar', 'solar',
  'certificate', 'verification', 'verify', 'authentic', 'tamper', 'hash', 'blockchain',
  'hi', 'hello', 'hey', 'help', 'what can you do', 'who are you', 'how does this work'
];

export async function classifyQueryScope(params: {
  userQuery: string;
  hasDocument: boolean;
  hasActivePolicy?: boolean;
}): Promise<ScopeClassificationResult> {
  const { userQuery, hasDocument, hasActivePolicy } = params;
  const qTrim = (userQuery || '').trim();

  // Rule 0: Attached/uploaded documents are ALWAYS in-scope
  if (hasDocument) {
    return {
      inScope: true,
      isMixed: false,
      inScopeQuery: qTrim
    };
  }

  // Empty query treated as default in-scope overview request
  if (!qTrim) {
    return {
      inScope: true,
      isMixed: false,
      inScopeQuery: ''
    };
  }

  const qLower = qTrim.toLowerCase();

  // Try Gemini classification if available
  const ai = getGeminiClient();
  if (ai) {
    try {
      const prompt = `${SYSTEM_SCOPE_INSTRUCTION}

You are acting as the intent classifier for CivicSense AI.
Examine the following user query and classify whether it is IN-SCOPE or OUT-OF-SCOPE.

IN-SCOPE examples:
- "What schemes can I apply for with income 2 Lakhs?"
- "How do I apply for PM Kisan?"
- "Is this scholarship letter authentic?"
- "What does this court notice mean?"
- "How to update address on Aadhaar?"
- "How to get a driving license?"
- "Hello, what can you help me with?"

OUT-OF-SCOPE examples:
- "What's the weather in Delhi today?"
- "Who won the cricket match yesterday?"
- "Write a poem about rain."
- "How do I code a binary search in Python?"
- "Give me a recipe for chicken biryani."

MIXED Query examples:
- "What's the weather today, and also am I eligible for PM Kisan?" -> in_scope: true, is_mixed: true, in_scope_query: "am I eligible for PM Kisan?", out_of_scope_query: "What's the weather today"

User Query: "${qTrim}"

Respond STRICTLY as JSON with key names:
{
  "in_scope": boolean,
  "is_mixed": boolean,
  "in_scope_query": string,
  "out_of_scope_query": string
}`;

      let text = '';
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
          config: { responseMimeType: 'application/json' }
        });
        text = response.text || '';
      } catch {
        const fallbackRes = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: prompt,
          config: { responseMimeType: 'application/json' }
        });
        text = fallbackRes.text || '';
      }

      const parsed = JSON.parse(text);
      if (typeof parsed.in_scope === 'boolean') {
        if (!parsed.in_scope) {
          return {
            inScope: false,
            isMixed: false,
            inScopeQuery: '',
            declineMessage: DEFAULT_DECLINE_MESSAGE
          };
        }

        return {
          inScope: true,
          isMixed: Boolean(parsed.is_mixed),
          inScopeQuery: parsed.in_scope_query || qTrim,
          outOfScopeQuery: parsed.out_of_scope_query || ''
        };
      }
    } catch (e) {
      console.warn('Gemini scope classification error, falling back to pattern matching:', e);
    }
  }

  // Fallback pattern matching
  const hasOutOfScopeMatch = OUT_OF_SCOPE_PATTERNS.some(p => qLower.includes(p));
  const hasInScopeMatch = IN_SCOPE_PATTERNS.some(p => qLower.includes(p));

  if (hasOutOfScopeMatch && !hasInScopeMatch && !hasActivePolicy) {
    return {
      inScope: false,
      isMixed: false,
      inScopeQuery: '',
      declineMessage: DEFAULT_DECLINE_MESSAGE
    };
  }

  if (hasOutOfScopeMatch && hasInScopeMatch) {
    const matchedOut = OUT_OF_SCOPE_PATTERNS.find(p => qLower.includes(p)) || 'off-topic query';
    return {
      inScope: true,
      isMixed: true,
      inScopeQuery: qTrim,
      outOfScopeQuery: matchedOut
    };
  }

  return {
    inScope: true,
    isMixed: false,
    inScopeQuery: qTrim
  };
}
