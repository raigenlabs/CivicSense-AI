/**
 * civic - Problem Section
 */

import React from 'react';
import { FileText, HelpCircle, ShieldAlert, ArrowRight } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section className="bg-[#F5F5F5] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF4D0D]/10 text-[#FF4D0D] text-xs font-extrabold uppercase tracking-wider">
            Current Challenges
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            The Problem With Government Schemes Today
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium leading-relaxed max-w-2xl mx-auto">
            Every year, thousands of crores in government benefits go unclaimed — not because people aren't eligible, but because they never found out.
          </p>
        </div>

        {/* 3 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] border border-[#ECECEC] hover:border-[#FF4D0D]/40 transition-all duration-300 space-y-4 flex flex-col justify-between hover:-translate-y-1">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[16px] bg-[#FF4D0D]/10 text-[#FF4D0D] ring-1 ring-[#FF4D0D]/20 flex items-center justify-center font-bold group-hover:scale-110 group-hover:bg-[#FF4D0D] group-hover:text-white transition-all duration-300">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-extrabold text-[#181818] tracking-tight">📄 Too Many PDFs</h3>
              <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
                Government schemes are buried in 30–100 page legal documents full of complex jargon nobody has time or patience to read.
              </p>
            </div>
          </div>

          <div className="group bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] border border-[#ECECEC] hover:border-[#FF4D0D]/40 transition-all duration-300 space-y-4 flex flex-col justify-between hover:-translate-y-1">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[16px] bg-[#FF4D0D]/10 text-[#FF4D0D] ring-1 ring-[#FF4D0D]/20 flex items-center justify-center font-bold group-hover:scale-110 group-hover:bg-[#FF4D0D] group-hover:text-white transition-all duration-300">
              <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-extrabold text-[#181818] tracking-tight">❓ Hard to Know Qualification</h3>
              <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
                Citizens struggle to match income, occupation, or category rules — leading to wasted hours applying for ineligible schemes.
              </p>
            </div>
          </div>

          <div className="group bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] border border-[#ECECEC] hover:border-[#FF4D0D]/40 transition-all duration-300 space-y-4 flex flex-col justify-between hover:-translate-y-1">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[16px] bg-[#FF4D0D]/10 text-[#FF4D0D] ring-1 ring-[#FF4D0D]/20 flex items-center justify-center font-bold group-hover:scale-110 group-hover:bg-[#FF4D0D] group-hover:text-white transition-all duration-300">
              <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-extrabold text-[#181818] tracking-tight">🕵️ Fake Circular Scams</h3>
              <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
                Fake circulars and tampered PDFs spread rapidly on WhatsApp. There's no easy way to confirm official government authenticity.
              </p>
            </div>
          </div>
        </div>

        {/* Transition Line */}
        <div className="bg-[#FFFFFF] rounded-[20px] p-5 sm:p-6 border border-[#ECECEC] text-center shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#FF4D0D]" />
          <p className="text-xs sm:text-sm font-extrabold text-[#181818] flex items-center justify-center flex-wrap gap-2.5">
            <span>civic solves all three — with AI that reads for you, checks eligibility instantly, and verifies documents on blockchain.</span>
            <ArrowRight className="w-4 h-4 text-[#FF4D0D] inline" />
          </p>
        </div>
      </div>
    </section>
  );
};
