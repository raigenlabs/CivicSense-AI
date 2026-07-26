/**
 * CivicSense AI - Policy Agent
 * Performs RAG summarization, action plan generation, and policy Q&A using Gemini API
 */

import { GoogleGenAI } from '@google/genai';
import { PolicyScheme } from '../../../src/types';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export async function generateSchemeSummaryAndPlan(policy: PolicyScheme): Promise<{
  summary: string;
  actionPlan: string[];
}> {
  const ai = getGeminiClient();

  if (!ai) {
    // Fallback if API key is missing
    return {
      summary: `The ${policy.title} is managed by the ${policy.department}. Key benefits include: ${policy.benefits.join(', ')}. Key eligibility threshold: Income limit up to ₹${policy.eligibility.maxAnnualIncome?.toLocaleString('en-IN') || 'N/A'}.`,
      actionPlan: policy.applicationSteps
    };
  }

  try {
    const prompt = `You are CivicSense AI's Policy Agent. Summarize the following government scheme in simple, clear citizen-friendly English (3-4 concise sentences) and list a 5-step step-by-step action plan to apply.

CRITICAL FORMATTING INSTRUCTIONS:
Do NOT use any markdown formatting under any circumstances.
- Do NOT use headings (#, ##, ###).
- Do NOT use bold (**text**) or italics (*text*).
- Do NOT use bullet points starting with * or -. Use clean short sentences.
- Do NOT use tables or code blocks.
- Use clean plain text with short paragraphs.
- If dates or important information exist, write them clearly on separate lines in plain text like:
  Important Dates:
  Notice Issued Date: 14 November 2025
  Last Date: 15 January 2026
    
Policy Name: ${policy.title}
Department: ${policy.department}
Full Policy Text: ${policy.fullPolicyText}
Benefits: ${policy.benefits.join('; ')}
Application Steps: ${policy.applicationSteps.join('; ')}

Format your response strictly as JSON with keys "summary" (string, plain text only) and "actionPlan" (array of plain text strings).`;

    let text = '';
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      text = response.text || '';
    } catch {
      // Fallback to gemini-3.1-flash-lite if 3.6-flash is rate-limited
      const fallbackResponse = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      text = fallbackResponse.text || '';
    }

    const parsed = JSON.parse(text);
    return {
      summary: parsed.summary || policy.shortDescription,
      actionPlan: Array.isArray(parsed.actionPlan) ? parsed.actionPlan : policy.applicationSteps
    };
  } catch (error) {
    console.warn('PolicyAgent Gemini call rate limited or unavailable, using deterministic fallback response.');
    return {
      summary: `${policy.title} is managed by ${policy.department}. Key benefits include: ${policy.benefits.join(', ')}. Key eligibility threshold: Income limit up to ₹${policy.eligibility.maxAnnualIncome?.toLocaleString('en-IN') || 'N/A'}.`,
      actionPlan: policy.applicationSteps
    };
  }
}

export async function answerPolicyQuestion(policy: PolicyScheme, userQuery: string): Promise<string> {
  const ai = getGeminiClient();

  if (!ai) {
    return `Regarding ${policy.title}: ${policy.shortDescription}. Benefits: ${policy.benefits.join(', ')}. Required documents: ${policy.requiredDocuments.join(', ')}. Application deadline: ${policy.applicationDeadline}.`;
  }

  try {
    const prompt = `You are CivicSense AI Policy Agent assisting a citizen.
You ONLY answer questions about government schemes, policies, eligibility, required documents, application steps, or official notices.
If the question is completely off-topic (e.g. weather, sports, poems, coding), politely decline and state what you can help with regarding this policy.

Answer the user's question clearly, politely, and accurately based on the provided policy context.

CRITICAL FORMATTING INSTRUCTIONS:
Do NOT use markdown formatting under any circumstances.
- Do NOT use headings (#, ##, ###).
- Do NOT use bold (**text**) or italics (*text*).
- Do NOT use bullet points starting with * or -. Use clean short sentences.
- Do NOT use tables or code blocks.
- Use clean plain text with short paragraphs.
- If dates or important information exist, write them clearly on separate lines in plain text like:
  Important Dates:
  Notice Issued Date: 14 November 2025
  Last Date: 15 January 2026

Policy: ${policy.title} (${policy.department})
Policy Details: ${policy.fullPolicyText}
Benefits: ${policy.benefits.join(', ')}
Required Documents: ${policy.requiredDocuments.join(', ')}
Application Deadline: ${policy.applicationDeadline}

User Question: "${userQuery}"

Provide a direct, helpful 3-5 sentence answer in friendly citizen-facing plain text.`;

    let text = '';
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });
      text = response.text || '';
    } catch {
      const fallback = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
      });
      text = fallback.text || '';
    }

    return text || `For ${policy.title}, key details are: ${policy.shortDescription}`;
  } catch (err) {
    console.warn('PolicyAgent Q&A rate limited, using fallback response.');
    return `For ${policy.title}, key details are: ${policy.shortDescription}. Benefits include: ${policy.benefits.join(', ')}. Required documents: ${policy.requiredDocuments.join(', ')}.`;
  }
}
