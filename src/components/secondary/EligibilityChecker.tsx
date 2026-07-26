/**
 * CivicSense AI - EligibilityChecker Component
 * Runs deterministic rule engine against user profile for all 8 schemes
 * Displays score tiers (100, 80, 50, 20) with missing requirement gap analysis (FR-16, FR-17)
 */

import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, FileText, Sparkles, AlertCircle } from 'lucide-react';
import { EligibilityResult } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export const EligibilityChecker: React.FC = () => {
  const { user, token } = useAuth();
  const { openSchemeInChatbot } = useApp();

  const [results, setResults] = useState<EligibilityResult[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function runCheck() {
      setLoading(true);
      try {
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        const activeToken = token || localStorage.getItem('civic_token');
        if (activeToken) headers['Authorization'] = `Bearer ${activeToken}`;
        const res = await fetch('/api/eligibility/check-all', { method: 'POST', headers });
        const data = await res.json();
        if (data.success) {
          setResults(data.data);
        }
      } catch (err) {
        console.error('Eligibility check error:', err);
      } finally {
        setLoading(false);
      }
    }
    runCheck();
  }, [user, token]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-24 md:pb-8">
      {/* Header Banner */}
      <div className="bg-[#1E1B22] text-white rounded-[24px] p-6 md:p-8 relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#3DBE64]/20 border border-[#3DBE64]/30 text-[#3DBE64] text-xs font-bold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Deterministic Rule Engine Evaluation</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
          Eligibility Check for {user?.name}
        </h1>
        <p className="text-xs md:text-sm text-[#999999] max-w-xl leading-relaxed">
          Evaluated against {user?.occupation} • Annual Income: ₹{user?.annualIncome?.toLocaleString('en-IN')} • {user?.state}. Below are your exact scores and missing document gaps.
        </p>
      </div>

      {/* Results List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-32 rounded-[20px] bg-[#FFFFFF] border border-[#ECECEC] animate-pulse p-4"></div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {results.map(res => {
            const scoreColor =
              res.score === 100 ? 'text-[#3DBE64] bg-[#3DBE64]/10 border-[#3DBE64]/30' :
              res.score === 80 ? 'text-[#3DBE64] bg-[#3DBE64]/10 border-[#3DBE64]/30' :
              res.score === 50 ? 'text-[#FF4D0D] bg-[#FF4D0D]/10 border-[#FF4D0D]/30' :
              'text-[#666666] bg-[#F5F5F5] border-[#ECECEC]';

            return (
              <div
                key={res.policyId}
                className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all hover:border-[#FF4D0D] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECECEC] pb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#999999]">Scheme Name</span>
                    <h3 className="text-base font-bold text-[#181818]">{res.policyTitle}</h3>
                  </div>

                  {/* Score Tier Badge */}
                  <div className={`px-4 py-2 rounded-[16px] border text-center font-bold text-sm ${scoreColor}`}>
                    <span>{res.score} / 100</span>
                    <span className="text-[10px] uppercase block font-semibold">{res.tierLabel}</span>
                  </div>
                </div>

                {/* Matching Factors */}
                {res.matchingFactors.length > 0 && (
                  <div>
                    <p className="text-[11px] font-bold text-[#3DBE64] uppercase tracking-wider mb-1.5 flex items-center">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Satisfied Rules:
                    </p>
                    <ul className="space-y-1 pl-1">
                      {res.matchingFactors.map((f, idx) => (
                        <li key={idx} className="text-xs text-[#181818] font-medium flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#3DBE64] mr-2"></span> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Missing Requirements / Gaps (FR-17) */}
                {res.missingRequirements.length > 0 && (
                  <div className="p-3.5 rounded-[16px] bg-[#FF4D0D]/5 border border-[#FF4D0D]/20">
                    <p className="text-[11px] font-bold text-[#FF4D0D] uppercase tracking-wider mb-1 flex items-center">
                      <AlertTriangle className="w-3.5 h-3.5 mr-1" /> Explicit Gap Analysis (Missing Requirements):
                    </p>
                    <ul className="space-y-1 pl-1">
                      {res.missingRequirements.map((req, idx) => (
                        <li key={idx} className="text-xs text-[#FF4D0D] font-medium">
                          ⚠️ {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Required Documents Checklist */}
                {res.missingDocuments.length > 0 && (
                  <div className="pt-2">
                    <p className="text-[11px] font-bold text-[#666666] uppercase tracking-wider mb-1">
                      📄 Documents Needed to Complete Application:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {res.missingDocuments.map((doc, idx) => (
                        <span key={idx} className="text-[11px] font-medium bg-[#F5F5F5] text-[#181818] px-2.5 py-1 rounded-full border border-[#ECECEC]">
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action CTA */}
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => openSchemeInChatbot(res.policyId)}
                    className="px-4 py-2 rounded-[12px] bg-[#1E1B22] text-white hover:bg-[#FF4D0D] font-bold text-xs transition-colors flex items-center"
                  >
                    Open Scheme & Chat AI <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
