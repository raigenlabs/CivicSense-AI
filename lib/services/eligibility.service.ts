/**
 * CivicSense AI - Deterministic Eligibility Rule Engine
 * Evaluates citizen profile against policy rules deterministically.
 */

import { UserProfile, PolicyScheme, EligibilityResult } from '../../src/types';
import { getAllPolicies, getPolicyById } from './policy.service';

export async function evaluateEligibility(profile: UserProfile, policy: PolicyScheme): Promise<EligibilityResult> {
  const matchingFactors: string[] = [];
  const missingRequirements: string[] = [];
  const missingDocuments: string[] = [];

  const rules = policy.eligibility;
  let penaltyPoints = 0;

  // 1. Annual Income Check
  if (rules.maxAnnualIncome !== undefined && profile.annualIncome !== undefined) {
    if (profile.annualIncome <= rules.maxAnnualIncome) {
      matchingFactors.push(`Income ₹${profile.annualIncome.toLocaleString('en-IN')} is within maximum limit (₹${rules.maxAnnualIncome.toLocaleString('en-IN')})`);
    } else {
      const diff = profile.annualIncome - rules.maxAnnualIncome;
      penaltyPoints += 40;
      missingRequirements.push(`Annual income ₹${profile.annualIncome.toLocaleString('en-IN')} exceeds policy threshold (₹${rules.maxAnnualIncome.toLocaleString('en-IN')}) by ₹${diff.toLocaleString('en-IN')}`);
    }
  }

  // 2. Age Check
  if (profile.age !== undefined) {
    if (rules.minAge !== undefined && profile.age < rules.minAge) {
      penaltyPoints += 50;
      missingRequirements.push(`Age (${profile.age} yrs) is below minimum requirement of ${rules.minAge} yrs`);
    } else if (rules.maxAge !== undefined && profile.age > rules.maxAge) {
      penaltyPoints += 50;
      missingRequirements.push(`Age (${profile.age} yrs) exceeds maximum limit of ${rules.maxAge} yrs`);
    } else if (rules.minAge !== undefined || rules.maxAge !== undefined) {
      matchingFactors.push(`Age ${profile.age} falls within eligible age bracket`);
    }
  }

  // 3. Occupation Check
  if (rules.allowedOccupations && rules.allowedOccupations.length > 0) {
    if (!profile.occupation) {
      penaltyPoints += 15;
      missingRequirements.push(`Occupation is not set in profile (Requires: ${rules.allowedOccupations.join(', ')})`);
    } else {
      const userOcc = profile.occupation.toLowerCase();
      const isAllowed = rules.allowedOccupations.some(occ =>
        occ.toLowerCase().includes(userOcc) || userOcc.includes(occ.toLowerCase())
      );
      if (isAllowed) {
        matchingFactors.push(`Occupation (${profile.occupation}) matches target category`);
      } else {
        penaltyPoints += 30;
        missingRequirements.push(`Occupation (${profile.occupation}) does not match scheme target (${rules.allowedOccupations.slice(0, 3).join(', ')})`);
      }
    }
  }

  // 4. State / Region Check
  if (rules.allowedStates && rules.allowedStates.length > 0) {
    if (!profile.state) {
      penaltyPoints += 10;
      missingRequirements.push(`State not specified in profile`);
    } else if (!rules.allowedStates.includes(profile.state)) {
      penaltyPoints += 40;
      missingRequirements.push(`Scheme restricted to ${rules.allowedStates.join(', ')} (Your state: ${profile.state})`);
    } else {
      matchingFactors.push(`State (${profile.state}) is eligible`);
    }
  } else {
    matchingFactors.push('Available for all States and Union Territories');
  }

  // 5. Category Check (General, OBC, SC, ST, EWS)
  if (rules.allowedCategories && rules.allowedCategories.length > 0) {
    if (profile.category && rules.allowedCategories.includes(profile.category)) {
      matchingFactors.push(`Category (${profile.category}) matches reservation criteria`);
    } else if (!profile.category) {
      penaltyPoints += 5;
    }
  }

  // 6. Documents Check
  if (policy.requiredDocuments && policy.requiredDocuments.length > 0) {
    // Check missing documents from general typical citizen profiles
    missingDocuments.push(...policy.requiredDocuments);
  }

  // Score computation
  let score = 100 - penaltyPoints;
  if (score > 100) score = 100;
  if (score < 20) score = 20;

  // Tier quantization per SDD: 100, 80, 50, 20
  let finalScore: number = 100;
  let tierLabel: 'Fully Eligible' | 'Highly Likely' | 'Missing Requirements' | 'Ineligible' = 'Fully Eligible';

  if (score >= 90) {
    finalScore = 100;
    tierLabel = 'Fully Eligible';
  } else if (score >= 70) {
    finalScore = 80;
    tierLabel = 'Highly Likely';
  } else if (score >= 40) {
    finalScore = 50;
    tierLabel = 'Missing Requirements';
  } else {
    finalScore = 20;
    tierLabel = 'Ineligible';
  }

  return {
    policyId: policy.id,
    policyTitle: policy.title,
    score: finalScore,
    tierLabel,
    missingRequirements,
    matchingFactors,
    missingDocuments,
  };
}

export async function evaluateAllPolicies(profile: UserProfile): Promise<EligibilityResult[]> {
  const policies = await getAllPolicies();
  const results: EligibilityResult[] = [];
  for (const policy of policies) {
    const res = await evaluateEligibility(profile, policy);
    results.push(res);
  }
  return results.sort((a, b) => b.score - a.score);
}
