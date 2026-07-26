/**
 * CivicSense AI - Eligibility Agent
 * Converts deterministic eligibility score into clear citizen explanation
 */

import { GoogleGenAI } from '@google/genai';
import { UserProfile, PolicyScheme, EligibilityResult } from '../../../src/types';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
  });
}

export async function explainEligibility(profile: UserProfile, policy: PolicyScheme, evalResult: EligibilityResult): Promise<string> {
  const ai = getGeminiClient();

  const factorSummary = evalResult.matchingFactors.length > 0
    ? `Matches: ${evalResult.matchingFactors.join('; ')}.`
    : '';
  const gapSummary = evalResult.missingRequirements.length > 0
    ? `Gaps/Requirements: ${evalResult.missingRequirements.join('; ')}.`
    : 'No missing requirements.';

  if (!ai) {
    return `Eligibility Score: ${evalResult.score}/100 (${evalResult.tierLabel}). ${factorSummary} ${gapSummary}`;
  }

  try {
    const prompt = `You are CivicSense AI's Eligibility Agent. Explain the citizen's eligibility evaluation for the policy "${policy.title}" in 2-3 warm, encouraging sentences.

CRITICAL FORMATTING INSTRUCTIONS:
Do NOT use markdown formatting under any circumstances.
- Do NOT use headings (#, ##, ###).
- Do NOT use bold (**text**) or italics (*text*).
- Do NOT use bullet points starting with * or -. Use clean short sentences.
- Do NOT use tables or code blocks.
- Use clean plain text with short paragraphs.

Citizen Profile: Name=${profile.name}, Age=${profile.age || 'N/A'}, Occupation=${profile.occupation || 'N/A'}, Income=₹${profile.annualIncome?.toLocaleString('en-IN') || 'N/A'}, State=${profile.state || 'N/A'}.
Deterministic Score: ${evalResult.score}/100 (${evalResult.tierLabel}).
Matching Criteria: ${evalResult.matchingFactors.join(', ')}
Gaps/Missing Requirements: ${evalResult.missingRequirements.join(', ') || 'None'}

In clean plain English (no markdown formatting), tell the citizen why they are eligible or what exact missing factor/document they need to resolve.`;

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

    return text || `Eligibility Score: ${evalResult.score}/100 (${evalResult.tierLabel}). ${gapSummary}`;
  } catch {
    console.warn('EligibilityAgent Gemini call rate limited or offline.');
    return `Eligibility Score: ${evalResult.score}/100 (${evalResult.tierLabel}). ${gapSummary}`;
  }
}
