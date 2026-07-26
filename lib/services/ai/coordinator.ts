/**
 * CivicSense AI - Coordinator Agent
 * Central dispatcher that classifies user intent, fans out queries in parallel (`Promise.all`)
 * to specialized agents (PolicyAgent, EligibilityAgent, VerificationAgent, TranslationAgent),
 * and merges their responses into a single cohesive output.
 */

import { GoogleGenAI } from '@google/genai';
import { UserProfile, PolicyScheme, ChatMessage, BlockchainVerificationCard, EligibilityResult } from '../../../src/types';
import { getPolicyById, getAllPolicies } from '../policy.service';
import { generateSchemeSummaryAndPlan, answerPolicyQuestion } from './policy-agent';
import { evaluateEligibility } from '../eligibility.service';
import { explainEligibility } from './eligibility-agent';
import { processDocumentVerification } from './verification-agent';
import { translateSimplifiedText } from './translation-agent';
import { processGeneralCivicQuery, UploadedDocumentData } from './general-agent';
import { classifyQueryScope } from './scope-classifier';

export function stripMarkdown(text: string): string {
  if (!text) return '';
  return text
    // Remove headers (# Header, ## Header, etc.)
    .replace(/^#{1,6}\s+/gm, '')
    // Remove bold and italic formatting (**text**, *text*, __text__, _text_)
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    // Remove remaining stray asterisks or underscores used for emphasis
    .replace(/[\*\_]{1,2}/g, '')
    // Remove inline code ticks and code block backticks
    .replace(/```[\s\S]*?```/g, match => match.replace(/```/g, ''))
    .replace(/`([^`]+)`/g, '$1')
    // Remove bullet points starting with * or - at line starts
    .replace(/^[\*\-]\s+/gm, '')
    // Clean up multiple empty lines
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
  });
}

export interface CoordinatorResult {
  messageText: string;
  agentsUsed: string[];
  actionSteps?: string[];
  officialLinks?: { title: string; url: string }[];
  trustCard?: BlockchainVerificationCard;
  eligibilityReport?: EligibilityResult;
}

const SCHEME_OFFICIAL_URLS: Record<string, { title: string; url: string }> = {
  'pm-kisan': { title: 'PM-KISAN Official Portal (pmkisan.gov.in)', url: 'https://pmkisan.gov.in' },
  'ayushman-bharat': { title: 'PM-JAY Beneficiary Portal (beneficiary.nha.gov.in)', url: 'https://beneficiary.nha.gov.in' },
  'pm-mudra': { title: 'JanSamarth Portal for Mudra Loans (jansamarth.in)', url: 'https://jansamarth.in' },
  'pm-awas': { title: 'PMAY Urban Official Portal (pmaymis.gov.in)', url: 'https://pmaymis.gov.in' },
  'startup-india': { title: 'Startup India Seed Fund Portal (startupindia.gov.in)', url: 'https://startupindia.gov.in' },
  'nmms-scholarship': { title: 'National Scholarship Portal (scholarships.gov.in)', url: 'https://scholarships.gov.in' },
  'pm-solar-ghar': { title: 'PM Surya Ghar Portal (pmsuryaghar.gov.in)', url: 'https://pmsuryaghar.gov.in' }
};

export async function processCoordinatorQuery(params: {
  userQuery: string;
  userProfile: UserProfile;
  activePolicyId?: string;
  uploadedDocumentText?: string;
  uploadedDocumentData?: UploadedDocumentData;
  verificationCard?: BlockchainVerificationCard;
  targetLanguage?: string;
}): Promise<CoordinatorResult> {
  const { userQuery, userProfile, activePolicyId, uploadedDocumentText, uploadedDocumentData, verificationCard, targetLanguage } = params;
  const agentsUsed: string[] = ['CoordinatorAgent'];

  const hasDoc = Boolean(uploadedDocumentText) || Boolean(uploadedDocumentData) || Boolean(verificationCard);

  // Intent classification & Scope Lock Check
  const scopeResult = await classifyQueryScope({
    userQuery,
    hasDocument: hasDoc,
    hasActivePolicy: Boolean(activePolicyId)
  });

  if (!scopeResult.inScope) {
    let declineText = scopeResult.declineMessage || "I can only help with questions about government schemes, eligibility, policies, and official or legal documents here on CivicSense AI. Ask me about a scheme, your eligibility, or upload a document — happy to help with that!";
    
    if (targetLanguage && targetLanguage !== 'en') {
      agentsUsed.push('TranslationAgent');
      declineText = await translateSimplifiedText(declineText, targetLanguage);
    }

    return {
      messageText: stripMarkdown(declineText),
      agentsUsed,
      actionSteps: [
        'Ask about a government scheme or welfare policy (e.g., PM-KISAN, Ayushman Bharat)',
        'Check your scheme eligibility based on your profile',
        'Upload a government circular, notice, or document to verify or summarize'
      ],
      officialLinks: [
        { title: 'National Government Services Portal', url: 'https://services.india.gov.in' }
      ]
    };
  }

  // Use the isolated in-scope portion if the query is a mix of in-scope and out-of-scope topics
  const effectiveQuery = scopeResult.isMixed && scopeResult.inScopeQuery ? scopeResult.inScopeQuery : userQuery;
  const qLower = (effectiveQuery || '').toLowerCase().trim();

  // Check if active policy is explicitly provided or matched
  const allPolicies = await getAllPolicies();
  let policy: PolicyScheme | undefined;

  if (activePolicyId) {
    policy = await getPolicyById(activePolicyId);
  }

  // If no active policy explicitly given, check if query contains exact scheme keywords
  if (!policy && qLower) {
    policy = allPolicies.find(p =>
      qLower.includes(p.id.toLowerCase()) ||
      qLower.includes(p.title.toLowerCase().split(' ')[0].toLowerCase())
    );
  }

  // OPEN CHATBOT MODE: No active scheme selected OR query is about general civic services/docs
  const isGeneralCivicQuery = !policy || Boolean(uploadedDocumentText) || Boolean(uploadedDocumentData) ||
    qLower.includes('license') || qLower.includes('licence') || qLower.includes('passport') ||
    qLower.includes('aadhaar') || qLower.includes('tax') || qLower.includes('pan card') ||
    qLower.includes('legal') || qLower.includes('notice') || qLower.includes('court') ||
    qLower.includes('certificate') || qLower.includes('ration') || qLower.includes('voter');

  if (!policy || (isGeneralCivicQuery && !activePolicyId)) {
    agentsUsed.push('GeneralCivicAgent', 'GeminiLLM');
    const genRes = await processGeneralCivicQuery({
      userQuery: effectiveQuery,
      uploadedDocumentText,
      uploadedDocumentData,
      verificationCard,
      targetLanguage,
      userProfile
    });

    let finalText = genRes.messageText;

    if (scopeResult.isMixed && scopeResult.outOfScopeQuery) {
      let mixedNote = `Note: I skipped your question regarding "${scopeResult.outOfScopeQuery}" as CivicSense AI only answers queries related to government schemes, policies, eligibility, and official or legal documents.`;
      if (targetLanguage && targetLanguage !== 'en') {
        mixedNote = await translateSimplifiedText(mixedNote, targetLanguage);
      }
      finalText = `${finalText}\n\n${mixedNote}`;
    }

    if (targetLanguage && targetLanguage !== 'en') {
      agentsUsed.push('TranslationAgent');
      finalText = await translateSimplifiedText(finalText, targetLanguage);
    }

    return {
      messageText: stripMarkdown(finalText),
      agentsUsed,
      actionSteps: (genRes.actionSteps || []).map(s => stripMarkdown(s)),
      officialLinks: genRes.officialLinks
    };
  }

  // SCHEME SPECIFIC MODE:
  const needsPolicySummary = qLower.includes('explain') || qLower.includes('summary') || qLower.includes('what is') || qLower.includes('details') || qLower.includes('how to apply') || !qLower;
  const needsEligibilityCheck = qLower.includes('eligible') || qLower.includes('eligibility') || qLower.includes('can i get') || qLower.includes('apply') || qLower.includes('am i');
  const needsVerification = Boolean(uploadedDocumentText) || qLower.includes('verify') || qLower.includes('genuine') || qLower.includes('authentic') || qLower.includes('tamper') || qLower.includes('hash');
  const needsComparison = qLower.includes('compare') || qLower.includes('versus') || qLower.includes('vs');

  // Multi-agent parallel execution using Promise.all
  const promises: {
    policyAnswer?: Promise<string>;
    summaryAndPlan?: Promise<{ summary: string; actionPlan: string[] }>;
    eligibilityEval?: Promise<{ evalRes: EligibilityResult; explanation: string }>;
    verificationCard?: Promise<BlockchainVerificationCard>;
  } = {};

  // 1. Policy Agent dispatch
  agentsUsed.push('PolicyAgent');
  if (needsPolicySummary) {
    promises.summaryAndPlan = generateSchemeSummaryAndPlan(policy);
  } else if (!needsVerification && !needsComparison) {
    promises.policyAnswer = answerPolicyQuestion(policy, effectiveQuery);
  }

  // 2. Eligibility Agent dispatch
  if (needsEligibilityCheck) {
    agentsUsed.push('EligibilityAgent');
    promises.eligibilityEval = (async () => {
      const evalRes = await evaluateEligibility(userProfile, policy!);
      const exp = await explainEligibility(userProfile, policy!, evalRes);
      return { evalRes, explanation: exp };
    })();
  }

  // 3. Verification Agent dispatch
  if (needsVerification) {
    agentsUsed.push('VerificationAgent');
    const docText = uploadedDocumentText || effectiveQuery;
    promises.verificationCard = processDocumentVerification(docText, policy.id);
  }

  // Resolve all dispatches in parallel
  const [summaryPlanRes, policyAnsRes, eligibilityRes, verificationRes] = await Promise.all([
    promises.summaryAndPlan,
    promises.policyAnswer,
    promises.eligibilityEval,
    promises.verificationCard
  ]);

  // Construct combined output text
  let finalResponseParts: string[] = [];
  let actionSteps: string[] | undefined;
  let trustCard: BlockchainVerificationCard | undefined;
  let eligibilityReport: EligibilityResult | undefined;

  // Append Summary / Plan
  if (summaryPlanRes) {
    finalResponseParts.push(`${policy.title} Overview:\n${summaryPlanRes.summary}`);
    actionSteps = summaryPlanRes.actionPlan;
  } else if (policyAnsRes) {
    finalResponseParts.push(policyAnsRes);
  }

  // Append Eligibility explanation
  if (eligibilityRes) {
    eligibilityReport = eligibilityRes.evalRes;
    finalResponseParts.push(`Eligibility Analysis for ${userProfile.name}:\n${eligibilityRes.explanation}`);
  }

  // Append Verification result
  if (verificationRes) {
    trustCard = verificationRes;
    finalResponseParts.push(`Blockchain Authenticity Status:\n${verificationRes.details}`);
  }

  // Handle comparison case
  if (needsComparison) {
    agentsUsed.push('PolicyAgent (Compare)');
    const p1 = allPolicies[0];
    const p2 = allPolicies[1];
    finalResponseParts.push(`Comparison: ${p1.title} vs ${p2.title}\n\n${p1.title}: Managed by ${p1.department}. Maximum income: ₹${p1.eligibility.maxAnnualIncome?.toLocaleString('en-IN') || 'N/A'}.\n\n${p2.title}: Managed by ${p2.department}. Benefits: ${p2.benefits[0]}.`);
  }

  let mergedResponseText = finalResponseParts.join('\n\n');

  if (scopeResult.isMixed && scopeResult.outOfScopeQuery) {
    let mixedNote = `Note: I skipped your question regarding "${scopeResult.outOfScopeQuery}" as CivicSense AI only answers queries related to government schemes, policies, eligibility, and official or legal documents.`;
    if (targetLanguage && targetLanguage !== 'en') {
      mixedNote = await translateSimplifiedText(mixedNote, targetLanguage);
    }
    mergedResponseText = `${mergedResponseText}\n\n${mixedNote}`;
  }

  // 4. Translation Agent dispatch if target language is requested
  if (targetLanguage && targetLanguage !== 'en') {
    agentsUsed.push('TranslationAgent');
    mergedResponseText = await translateSimplifiedText(mergedResponseText, targetLanguage);
  }

  const schemeLink = SCHEME_OFFICIAL_URLS[policy.id] || {
    title: `${policy.title} Portal`,
    url: 'https://services.india.gov.in'
  };

  return {
    messageText: stripMarkdown(mergedResponseText),
    agentsUsed,
    actionSteps: (actionSteps || policy.applicationSteps || []).map(s => stripMarkdown(s)),
    officialLinks: [schemeLink],
    trustCard,
    eligibilityReport
  };
}
