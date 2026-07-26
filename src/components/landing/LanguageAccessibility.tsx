/**
 * civic - Language & Accessibility Section
 */

import React from 'react';
import { Globe, Mic } from 'lucide-react';

export const LanguageAccessibilitySection: React.FC = () => {
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी (Hindi)' },
    { code: 'mr', name: 'मराठी (Marathi)' },
    { code: 'gu', name: 'ગુજરાતી (Gujarati)' },
    { code: 'ta', name: 'தமிழ் (Tamil)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'more', name: '+ 16 More Indian Languages' }
  ];

  return (
    <section className="bg-[#FFFFFF] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF4D0D]/10 border border-[#FF4D0D]/20 text-[#FF4D0D] text-xs font-extrabold uppercase tracking-wider">
            Linguistic Inclusion
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Government Schemes, In the Language You Actually Speak
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium leading-relaxed max-w-2xl mx-auto">
            Millions of citizens are excluded from government benefits simply because information exists only in English or complex legal Hindi. civic translates every AI-simplified explanation — not raw legal PDFs — into your native language.
          </p>
        </div>

        {/* Language Chips */}
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {languages.map(lang => (
            <div
              key={lang.code}
              className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#F5F5F5] border border-[#ECECEC] text-xs sm:text-sm font-extrabold text-[#181818] shadow-xs flex items-center space-x-2.5 hover:border-[#FF4D0D] hover:bg-[#FFEAE2] hover:text-[#FF4D0D] transition-all cursor-default"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF4D0D] shrink-0" />
              <span>{lang.name}</span>
            </div>
          ))}
        </div>

        {/* Voice Chat Callout */}
        <div className="bg-[#1E1B22] text-white rounded-[22px] p-5 sm:p-6 max-w-2xl mx-auto text-center border border-[#333333] shadow-lg flex items-center justify-center space-x-3.5 relative overflow-hidden">
          <div className="w-9 h-9 rounded-full bg-[#FF4D0D]/20 border border-[#FF4D0D]/40 flex items-center justify-center shrink-0">
            <Mic className="w-5 h-5 text-[#FF4D0D] animate-pulse" />
          </div>
          <p className="text-xs sm:text-sm font-extrabold text-white leading-relaxed">
            Includes Native Voice Chat support — speak your question in your dialect, hear your answer spoken back clearly.
          </p>
        </div>
      </div>
    </section>
  );
};
