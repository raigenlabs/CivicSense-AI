/**
 * CivicSense AI - General Civic & Document Agent
 * Handles open-domain citizen queries (Driving License, Passport, Aadhaar, Tax, Legal Docs, Custom PDFs)
 * Uses Gemini API (gemini-3.6-flash) with structured output (summary, action steps, official portal links)
 */

import { GoogleGenAI } from '@google/genai';
import { UserProfile, BlockchainVerificationCard } from '../../../src/types';
import { SYSTEM_SCOPE_INSTRUCTION } from './scope-classifier';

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

export interface GeneralQueryResult {
  messageText: string;
  actionSteps?: string[];
  officialLinks?: { title: string; url: string }[];
}

export interface UploadedDocumentData {
  mimeType: string;
  base64: string;
  name?: string;
}

export async function processGeneralCivicQuery(params: {
  userQuery: string;
  uploadedDocumentText?: string;
  uploadedDocumentData?: UploadedDocumentData;
  verificationCard?: BlockchainVerificationCard;
  targetLanguage?: string;
  userProfile?: UserProfile;
}): Promise<GeneralQueryResult> {
  const { userQuery, uploadedDocumentText, uploadedDocumentData, verificationCard, targetLanguage, userProfile } = params;
  const langName = LANGUAGE_NAMES[targetLanguage || 'en'] || 'English';
  const ai = getGeminiClient();

  if (ai) {
    try {
      const isScannedDoc = Boolean(uploadedDocumentData?.base64);
      let trustContext = '';
      if (verificationCard) {
        if (verificationCard.status === 'LATEST_OFFICIAL') {
          trustContext = `[BLOCKCHAIN TRUST LAYER: VERIFIED LATEST VERSION (100% Trust Score)]. Document SHA-256 hash matched Polygon smart contract record. Block #${verificationCard.blockNumber}, Tx: ${verificationCard.ledgerTxId}. Mention in 1 short sentence that this response is grounded in the official, verified government policy.`;
        } else if (verificationCard.status === 'OLDER_OFFICIAL') {
          trustContext = `[BLOCKCHAIN TRUST LAYER: VERIFIED OUTDATED VERSION (90% Trust Score)]. This is Version ${verificationCard.versionDetected}, but Version ${verificationCard.latestVersion} is currently active on Polygon. Mention in 1 short sentence that this response is based on an older official version and a newer version exists.`;
        } else if (verificationCard.status === 'TAMPERED') {
          trustContext = `[BLOCKCHAIN TRUST LAYER: VERIFICATION FAILED / TAMPERED (0% Trust Score)]. Document hash mismatch against Polygon ledger. Mention in a clear warning note that the document appears modified or unofficial compared to government records.`;
        } else if (verificationCard.status === 'NOT_REGISTERED') {
          trustContext = `[BLOCKCHAIN TRUST LAYER: VERIFICATION UNAVAILABLE / NOT REGISTERED]. This document is not registered in the official blockchain policy registry. Note that response is based on the unverified uploaded file.`;
        }
      }

      const prompt = `You are CivicSense AI — an authoritative, friendly Indian Government Civic & Legal AI Assistant.

SYSTEM SCOPE MANDATE:
${SYSTEM_SCOPE_INSTRUCTION}

You MUST ONLY answer questions about government schemes, policies, eligibility, required documents, application procedures, civil services, legal/official notices, circulars, certificates, user profile, or uploaded documents.
If the citizen asks an off-topic question (e.g. weather, sports, programming, creative writing, jokes, poems, casual chit-chat), politely decline and redirect them to government schemes, eligibility checks, or document verification.

The citizen has asked a query or uploaded a civic/legal document (including scanned documents/images/PDFs) to analyze and summarize.

Citizen Profile:
- Name: ${userProfile?.name || 'Citizen'}
- State: ${userProfile?.state || 'India'}
- Occupation: ${userProfile?.occupation || 'General Public'}

Requested Response Language: ${langName}

${trustContext}

${isScannedDoc ? `[ATTACHMENT DETECTED]: The user has attached a scanned document / image / PDF named "${uploadedDocumentData?.name || 'uploaded_document'}". Use your multimodal vision capabilities to perform precise OCR reading of all text in the document before analyzing.` : ''}

Uploaded Document Text (if extracted):
"""
${uploadedDocumentText ? uploadedDocumentText.substring(0, 5000) : 'None provided directly as plain text.'}
"""

User Query:
"${userQuery || 'Please read, perform OCR on this document/scanned image, summarize key points in easy regional language, and give sequential action steps and official links.'}"

Instructions:
1. Respond in clear, clean, citizen-friendly plain text with short paragraphs in ${langName}.
2. CRITICAL: Do NOT use any Markdown formatting under any circumstances.
   - Do NOT use headings (#, ##, ###).
   - Do NOT use bold (**text**) or italics (*text*).
   - Do NOT use bullet points starting with * or -. Use clean short sentences or paragraphs.
   - Do NOT use markdown tables or code blocks.
3. If dates or important information exist, write them clearly on separate lines in clean plain text like:
   Important Dates:
   Notice Issued Date: 14 November 2025
   Last Date: 15 January 2026
4. If a document or scanned image/PDF was uploaded, perform full OCR reading and provide a clear 3-5 sentence plain text summary of its core subject, rights, liabilities, key dates, fees, or obligations.
5. If the user is asking how to apply or access a service (e.g. driving licence, passport, Aadhaar update, ration card, land record, GST/tax, legal notice response, government scheme, etc.), explain the process clearly in simple plain text and give exact official government portal URLs (e.g. https://parivahan.gov.in, https://passportindia.gov.in, https://myaadhaar.uidai.gov.in, https://incometax.gov.in, https://digilocker.gov.in, https://services.india.gov.in, etc.).
6. Format response strictly as JSON with keys:
   - "messageText": string (Clean plain text overview/summary without any markdown formatting)
   - "actionSteps": array of 4-6 concise sequential action steps (plain text)
   - "officialLinks": array of objects with "title" and "url" (e.g. [{"title": "Parivahan Sarathi Portal", "url": "https://parivahan.gov.in"}])`;

      const contentsPayload: any[] = [];

      // Attach inlineData for multimodal Gemini vision / scanned document OCR
      if (uploadedDocumentData?.base64) {
        let rawBase64 = uploadedDocumentData.base64;
        if (rawBase64.includes('base64,')) {
          rawBase64 = rawBase64.split('base64,')[1];
        }
        contentsPayload.push({
          inlineData: {
            mimeType: uploadedDocumentData.mimeType || 'image/png',
            data: rawBase64
          }
        });
      }

      contentsPayload.push(prompt);

      let text = '';
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: contentsPayload,
          config: { responseMimeType: 'application/json' }
        });
        text = response.text || '';
      } catch {
        const fallbackRes = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: contentsPayload,
          config: { responseMimeType: 'application/json' }
        });
        text = fallbackRes.text || '';
      }

      const parsed = JSON.parse(text);

      return {
        messageText: parsed.messageText || 'Here are the details for your request.',
        actionSteps: Array.isArray(parsed.actionSteps) ? parsed.actionSteps : [],
        officialLinks: Array.isArray(parsed.officialLinks) ? parsed.officialLinks : []
      };
    } catch {
      console.warn('Gemini General Agent rate limited or offline, using fallback response.');
    }
  }

  // Fallback response generator if API key is missing or offline
  return generateFallbackCivicResponse(userQuery, uploadedDocumentText, targetLanguage, userProfile);
}

function generateFallbackCivicResponse(
  userQuery: string,
  docText?: string,
  targetLang?: string,
  userProfile?: UserProfile
): GeneralQueryResult {
  const q = userQuery.toLowerCase();

  if (docText) {
    return {
      messageText: `Document Summary & Analysis\n\nThe uploaded document contains official instructions regarding citizen compliance, verification requirements, and procedure steps. Key clauses emphasize identity verification via Aadhaar or DigiLocker and submission to the respective competent department authority.`,
      actionSteps: [
        'Review mandatory identity and eligibility criteria in the uploaded document.',
        'Gather required supporting proofs (Aadhaar Card, Address Proof, Passport photo).',
        'Upload verified digital copy on DigiLocker (digilocker.gov.in) for hash verification.',
        'Submit the completed form to the nodal department officer or official online portal.'
      ],
      officialLinks: [
        { title: 'DigiLocker Official Portal', url: 'https://digilocker.gov.in' },
        { title: 'National Government Services Portal', url: 'https://services.india.gov.in' }
      ]
    };
  }

  if (q.includes('license') || q.includes('licence') || q.includes('driving') || q.includes('dl') || q.includes('parivahan')) {
    return {
      messageText: `Driving License Application Process (Parivahan Sewa)\n\nApplying for a Driving License in India is managed digitally through the Ministry of Road Transport and Highways (MoRTH) Parivahan Sarathi portal. Candidates first apply for a Learner's License (LL), complete a 30-day waiting period, and then schedule a driving skill test for a Permanent Driving License (DL).`,
      actionSteps: [
        'Visit Parivahan Sarathi portal (parivahan.gov.in) and select your state.',
        'Click on "Apply for Learner License" and complete online Aadhaar e-KYC authentication.',
        'Upload required documents (Age Proof, Address Proof, Medical Certificate Form 1A).',
        'Pay fee online (approx. ₹150–₹200) and complete the online LL test.',
        'After 30 days, book an RTO slot on Parivahan for the Permanent DL skill test.',
        'Pass the driving test at your designated RTO to receive your Smart Card Driving License.'
      ],
      officialLinks: [
        { title: 'Parivahan Sarathi Official Portal', url: 'https://parivahan.gov.in' },
        { title: 'MoRTH Driving Services', url: 'https://sarathi.parivahan.gov.in' }
      ]
    };
  }

  if (q.includes('passport')) {
    return {
      messageText: `Passport Application Guide (Passport Seva)\n\nOfficial Indian Passport applications are processed through the Ministry of External Affairs (MEA) Passport Seva Kendra (PSK) portal. You can apply for a Fresh Passport or Re-issue under Normal or Tatkaal scheme.`,
      actionSteps: [
        'Register on Passport Seva Portal (passportindia.gov.in).',
        'Fill online application form for Ordinary Passport (36 or 60 pages).',
        'Pay application fee online (₹1,500 for Normal 36 pages) and schedule PSK appointment slot.',
        'Visit PSK on appointment date with original documents (Aadhaar, PAN Card, Birth Proof).',
        'Complete biometric capture and document verification at PSK counters.',
        'Local police verification will be conducted, followed by speed post passport delivery.'
      ],
      officialLinks: [
        { title: 'Passport Seva Official Portal', url: 'https://passportindia.gov.in' }
      ]
    };
  }

  if (q.includes('aadhaar') || q.includes('uidai')) {
    return {
      messageText: `Aadhaar Card Update & Download (UIDAI)\n\nYou can update demographic details (address, name, DOB, language) online via MyAadhaar portal, or visit an Aadhaar Seva Kendra for biometric updates (photo, fingerprint, iris scan).`,
      actionSteps: [
        'Visit MyAadhaar portal (myaadhaar.uidai.gov.in).',
        'Log in using Aadhaar Number and OTP sent to registered mobile number.',
        'Select "Address Update" or relevant update service.',
        'Upload valid proof document (Ration card, Electricity bill, Bank passbook).',
        'Pay online fee (₹50 for address update) and note the URN tracking code.'
      ],
      officialLinks: [
        { title: 'UIDAI MyAadhaar Portal', url: 'https://myaadhaar.uidai.gov.in' }
      ]
    };
  }

  return {
    messageText: `Civic & Policy Assistance\n\nRegarding your query about "${userQuery}": You can access official government welfare schemes, apply for citizen services, and verify document authenticity directly through verified central & state portals.`,
    actionSteps: [
      'Check eligibility and required proof documents (Aadhaar, Ration Card, Income Proof).',
      'Register on the official government service portal or DigiLocker.',
      'Submit the application and track status using application reference number.'
    ],
    officialLinks: [
      { title: 'National Government Services Portal', url: 'https://services.india.gov.in' },
      { title: 'DigiLocker Verification Portal', url: 'https://digilocker.gov.in' }
    ]
  };
}
