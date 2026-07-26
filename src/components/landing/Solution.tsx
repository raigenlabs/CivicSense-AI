/**
 * civic - Solution Section
 */

import React from 'react';
import { Brain, CheckCircle2, Link2, Globe } from 'lucide-react';

export const SolutionSection: React.FC = () => {
  return (
    <section className="bg-[#FFFFFF] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF4D0D]/10 text-[#FF4D0D] text-xs font-extrabold uppercase tracking-wider">
            All-In-One Solution
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Meet Your Personal Government Scheme Assistant
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium leading-relaxed max-w-2xl mx-auto">
            civic combines a multi-agent AI system, a rule-based eligibility engine, and blockchain-verified document trust into one simple conversation. Just tell it who you are — your occupation, income, state, and category — and it tells you exactly which schemes you qualify for, what documents you need, and how to apply. All explained in your own language.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <div className="group bg-[#F5F5F5] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#ECECEC] space-y-3.5 hover:border-[#FF4D0D]/40 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5">
            <div className="w-11 h-11 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform duration-300">
              <Brain className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#181818] tracking-tight">
              🧠 Understands Intent, Not Just Keywords
            </h3>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
              Ask in plain language — "schemes for women starting a business" — and get accurate results, even if the exact words never appear in any policy document.
            </p>
          </div>

          <div className="group bg-[#F5F5F5] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#ECECEC] space-y-3.5 hover:border-[#FF4D0D]/40 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5">
            <div className="w-11 h-11 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform duration-300">
              <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#181818] tracking-tight">
              ✅ Instant, Accurate Eligibility
            </h3>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
              A dedicated rule engine checks income, occupation, state, and category with mathematical precision — while AI explains the result in simple citizen words.
            </p>
          </div>

          <div className="group bg-[#F5F5F5] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#ECECEC] space-y-3.5 hover:border-[#FF4D0D]/40 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5">
            <div className="w-11 h-11 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform duration-300">
              <Link2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#181818] tracking-tight">
              🔗 Blockchain-Verified Trust
            </h3>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
              Every official policy is hashed and stored on the Polygon blockchain. Upload any PDF and instantly know if it's genuine or tampered.
            </p>
          </div>

          <div className="group bg-[#F5F5F5] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#ECECEC] space-y-3.5 hover:border-[#FF4D0D]/40 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5">
            <div className="w-11 h-11 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform duration-300">
              <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#181818] tracking-tight">
              🌐 Truly Multilingual Access
            </h3>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
              Every summary, chat answer, and document guide can be explained in Hindi, Marathi, Gujarati, Tamil, Telugu, and more.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
