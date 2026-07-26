/**
 * CivicSense AI - Recommendation Agent
 * Ranks policies tailored to citizen profile attributes
 */

import { UserProfile, PolicyScheme } from '../../../src/types';
import { getAllPolicies } from '../policy.service';
import { evaluateEligibility } from '../eligibility.service';

export async function getRecommendedPoliciesForUser(profile: UserProfile): Promise<{
  policy: PolicyScheme;
  matchScore: number;
  matchReason: string;
}[]> {
  const allPolicies = await getAllPolicies();
  const recommendations = [];

  for (const policy of allPolicies) {
    const evalRes = await evaluateEligibility(profile, policy);
    let reason = 'General public welfare scheme';

    if (profile.occupation && policy.eligibility.allowedOccupations?.some(o => o.toLowerCase().includes(profile.occupation!.toLowerCase()))) {
      reason = `Directly targeted for ${profile.occupation}s`;
    } else if (evalRes.score === 100) {
      reason = 'Perfect match based on income and region criteria';
    } else if (evalRes.score >= 80) {
      reason = 'High eligibility score with minimal documentation needed';
    }

    recommendations.push({
      policy,
      matchScore: evalRes.score,
      matchReason: reason
    });
  }

  return recommendations.sort((a, b) => b.matchScore - a.matchScore);
}
