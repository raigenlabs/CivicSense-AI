/**
 * civic - Final CTA Section
 */

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onCTAClick: () => void;
  onGovClick: () => void;
}

export const FinalCTASection: React.FC<FinalCTAProps> = ({ onCTAClick, onGovClick }) => {
  return (
    <section className="bg-[#1E1B22] text-white py-16 md:py-24 border-b border-[#333333] relative overflow-hidden">
      {/* Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#FF4D0D]/15 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center space-y-6 sm:space-y-7 relative z-10">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#FF4D0D]/20 border border-[#FF4D0D]/30 text-[#FF4D0D] text-xs font-extrabold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Get Started Today</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Stop Searching. Start Asking.
        </h2>

        <p className="text-sm sm:text-lg text-[#CCCCCC] font-medium max-w-2xl mx-auto leading-relaxed">
          Thousands of government schemes. One simple conversation. Answers in your language, verified on Polygon blockchain.
        </p>

        <div className="pt-3 sm:pt-5 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onCTAClick}
            className="w-full sm:w-auto px-7 py-4 rounded-[12px] bg-[#FF4D0D] hover:bg-[#E03E00] text-white font-extrabold text-xs sm:text-sm shadow-xl transition-all flex items-center justify-center space-x-2.5 cursor-pointer active:scale-[0.98]"
          >
            <span>Check My Eligibility Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-2">
          <button
            onClick={onGovClick}
            className="text-xs text-[#AAAAAA] hover:text-white font-bold underline transition-colors cursor-pointer"
          >
            Are you a government official? Access Nodal Officer Portal →
          </button>
        </div>
      </div>
    </section>
  );
};
