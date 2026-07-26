/**
 * civic - Eligibility Engine Section
 */

import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const EligibilityEngineSection: React.FC = () => {
  const items = [
    { title: 'Income Threshold Engine', desc: 'Exact mathematical threshold comparisons, zero approximations' },
    { title: 'Occupation & Land Matching', desc: 'Handles multi-occupation and complex OR/AND conditions' },
    { title: 'State & Union Territory Filtering', desc: 'Covers all 28 States & 8 UTs seamlessly' },
    { title: 'Social Category Matching', desc: 'General, OBC, SC, ST, EWS, and universal scheme rules' },
    { title: 'Document Gap Analysis', desc: 'Tells you exactly what\'s missing, not just a blind "ineligible"' },
    { title: 'Quantitative Match Score', desc: 'Generates a percentage match (e.g., 98% Match), not just yes/no' }
  ];

  return (
    <section className="bg-[#F5F5F5] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#3DBE64]/10 border border-[#3DBE64]/20 text-[#3DBE64] text-xs font-extrabold uppercase tracking-wider">
            Deterministic Rule Engine + AI
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Real Answers, Not Guesses
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium leading-relaxed max-w-2xl mx-auto">
            Government eligibility isn't something AI should 'estimate' — it depends on exact numbers and legal rules. civic pairs a deterministic Rule Engine with AI explanations: the engine computes your eligibility precisely, while AI explains the result in plain language.
          </p>
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item, idx) => (
            <div key={idx} className="group bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-5 sm:p-6 border border-[#ECECEC] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] space-y-2 flex items-start space-x-3.5 hover:border-[#3DBE64]/40 transition-all duration-300 hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#3DBE64]/10 text-[#3DBE64] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#3DBE64] group-hover:text-white transition-colors duration-300">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-xs sm:text-sm text-[#181818] tracking-tight">{item.title}</h3>
                <p className="text-xs text-[#666666] leading-relaxed mt-1 font-normal">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Callout */}
        <div className="bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border-l-4 border-l-[#FF4D0D] border border-[#ECECEC] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 relative overflow-hidden">
          <div className="space-y-1.5">
            <span className="text-xs font-black text-[#FF4D0D] uppercase tracking-wider block">Constructive Feedback Engine</span>
            <p className="text-xs sm:text-sm font-extrabold text-[#181818] leading-relaxed">
              Instead of a cold "Not Eligible," you get: <span className="text-[#FF4D0D] bg-[#FF4D0D]/10 px-2 py-0.5 rounded font-black">"You satisfy 4 of 5 requirements. Missing: Income Certificate. Upload it to apply."</span>
            </p>
            <p className="text-xs text-[#666666] font-medium">
              Because a rejection with an actionable next step is far more useful than a dead end.
            </p>
          </div>
          <AlertCircle className="w-8 h-8 text-[#FF4D0D] shrink-0 hidden sm:block" />
        </div>
      </div>
    </section>
  );
};
