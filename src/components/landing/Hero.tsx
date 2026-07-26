/**
 * civic - Hero Section
 */

import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2, MessageSquare, Send, Award } from 'lucide-react';

interface HeroProps {
  onCTAClick: () => void;
}

export const HeroSection: React.FC<HeroProps> = ({ onCTAClick }) => {
  return (
    <section className="relative bg-[#FFFFFF] border-b border-[#ECECEC] py-12 sm:py-16 md:py-24 overflow-hidden">
      {/* Background Radial Spotlights for depth */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FF4D0D]/8 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-7">
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-[#FF4D0D]/10 border border-[#FF4D0D]/20 text-[#FF4D0D] text-xs font-extrabold tracking-wide shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D0D] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4D0D]"></span>
              </span>
              <span>🇮🇳 India's AI-Powered Government Scheme Assistant</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-[#181818] tracking-tight leading-[1.15]">
              Find Every Government Scheme You Deserve — <span className="text-[#FF4D0D] underline decoration-[#FF4D0D]/20 decoration-wavy decoration-2">In Seconds, In Your Language.</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#555555] leading-relaxed max-w-2xl font-medium">
              civic reads thousands of government policies for you, checks your eligibility instantly, verifies every document on blockchain, and explains everything in plain Hindi, Tamil, Marathi, or 5+ other languages. No forms. No jargon. Just ask.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                onClick={onCTAClick}
                className="px-6 py-3.5 sm:px-7 sm:py-4 rounded-[12px] bg-[#FF4D0D] hover:bg-[#E03E00] text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2.5 cursor-pointer active:scale-[0.98]"
              >
                <span>Check My Eligibility Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onCTAClick}
                className="px-6 py-3.5 sm:px-7 sm:py-4 rounded-[12px] bg-[#F5F5F5] hover:bg-[#EAEAEA] border border-[#ECECEC] text-[#181818] font-bold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-[0.98]"
              >
                <span>Ask AI a Question</span>
                <MessageSquare className="w-4 h-4 text-[#FF4D0D]" />
              </button>
            </div>

            {/* Sample Prompts Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold text-[#666666]">
              <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider">Try asking:</span>
              <button onClick={onCTAClick} className="px-2.5 py-1 rounded-full bg-[#F5F5F5] hover:bg-[#FFEAE2] hover:text-[#FF4D0D] border border-[#ECECEC] text-[11px] transition-colors cursor-pointer">
                ⚡ "PM-Kisan for MP farmers"
              </button>
              <button onClick={onCTAClick} className="px-2.5 py-1 rounded-full bg-[#F5F5F5] hover:bg-[#FFEAE2] hover:text-[#FF4D0D] border border-[#ECECEC] text-[11px] transition-colors cursor-pointer">
                🎓 "Scholarships for SC/ST students"
              </button>
              <button onClick={onCTAClick} className="px-2.5 py-1 rounded-full bg-[#F5F5F5] hover:bg-[#FFEAE2] hover:text-[#FF4D0D] border border-[#ECECEC] text-[11px] transition-colors cursor-pointer hidden sm:inline-block">
                👩‍💼 "Women startup grants"
              </button>
            </div>

            {/* Trust Strip */}
            <div className="pt-4 border-t border-[#ECECEC] flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[11px] sm:text-xs font-bold text-[#555555]">
              <span className="flex items-center"><ShieldCheck className="w-4 h-4 text-[#3DBE64] mr-1.5 shrink-0" /> 🔒 Blockchain-Verified</span>
              <span className="flex items-center"><Sparkles className="w-4 h-4 text-[#FF4D0D] mr-1.5 shrink-0" /> 🌐 6+ Indian Languages</span>
              <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#3DBE64] mr-1.5 shrink-0" /> ⚡ Instant Eligibility</span>
              <span className="flex items-center"><Award className="w-4 h-4 text-[#FF4D0D] mr-1.5 shrink-0" /> 🛡️ Privacy First</span>
            </div>
          </div>

          {/* Right Visual Column - Live Chat Mockup */}
          <div className="lg:col-span-5">
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FF4D0D]/20 via-[#FF7A00]/10 to-[#3DBE64]/20 rounded-[26px] blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />

              <div className="relative bg-[#1E1B22] rounded-[22px] sm:rounded-[26px] p-4 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] text-white space-y-4 border border-[#333333] overflow-hidden">
                {/* Top Gradient Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF4D0D] via-[#FF7A00] to-[#3DBE64]" />
                
                {/* Chat Header */}
                <div className="flex items-center justify-between pb-3.5 border-b border-[#333333] pt-1">
                  <div className="flex items-center space-x-2.5">
                    <div className="px-2.5 py-1 rounded-[10px] bg-[#FF4D0D] text-white flex items-center justify-center font-black text-xs tracking-tight shadow-xs">
                      civic
                    </div>
                    <div>
                      <span className="text-xs font-extrabold block text-white tracking-wide">civic AI Assistant</span>
                      <span className="text-[10px] text-[#3DBE64] flex items-center font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3DBE64] mr-1.5 animate-pulse" />
                        Multi-Agent System Online
                      </span>
                    </div>
                  </div>
                  <span className="text-[9px] sm:text-[10px] px-2.5 py-1 rounded-full bg-[#2A2730] text-[#CCCCCC] border border-[#444444] font-mono font-semibold">
                    Polygon Testnet
                  </span>
                </div>

                {/* User Message */}
                <div className="flex justify-end">
                  <div className="bg-[#FF4D0D] text-white text-xs p-3.5 rounded-[18px] rounded-tr-xs max-w-[90%] sm:max-w-[85%] font-medium shadow-sm leading-relaxed">
                    "I am a farmer from Madhya Pradesh with 2 acres land. What schemes can I get?"
                  </div>
                </div>

                {/* AI Response Card */}
                <div className="space-y-2.5">
                  <div className="bg-[#2A2730] text-xs p-3.5 sm:p-4 rounded-[18px] rounded-tl-xs space-y-3 border border-[#444444] shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#3DBE64]/20 border border-[#3DBE64]/30 text-[#3DBE64] text-[10px] font-extrabold shadow-[0_0_10px_rgba(61,190,100,0.15)]">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> 98% Eligibility Match
                      </span>
                      <span className="text-[9px] sm:text-[10px] text-[#AAAAAA] font-medium">Policy + Eligibility Agent</span>
                    </div>

                    <h3 className="font-extrabold text-xs sm:text-sm text-white tracking-tight">PM-Kisan Samman Nidhi Yojana</h3>
                    <p className="text-[11px] text-[#DDDDDD] leading-relaxed">
                      Financial support of <strong className="text-white font-bold">₹6,000 per year</strong> in 3 equal installments directly transferred for land-holding farmers in MP.
                    </p>

                    <div className="bg-[#1E1B22] p-3 rounded-[12px] text-[10px] space-y-1.5 text-[#BBBBBB] border border-[#3A3642]">
                      <div className="flex justify-between">
                        <span>• Annual Income Limit:</span>
                        <span className="text-white font-bold">Under ₹2,000,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>• Documents Needed:</span>
                        <span className="text-white font-bold">Aadhaar (offline match), Land Records</span>
                      </div>
                      <div className="flex justify-between text-[#3DBE64] font-bold pt-1.5 border-t border-[#333333]">
                        <span>• Blockchain Status:</span>
                        <span>Verified #39281 (SHA-256)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Input Placeholder */}
                <div className="flex items-center space-x-2 pt-1">
                  <div className="flex-1 bg-[#2A2730] border border-[#444444] rounded-[12px] px-3.5 py-2.5 text-[11px] sm:text-xs text-[#888888] flex items-center justify-between font-medium">
                    <span>Ask in Hindi, Marathi, Tamil or English...</span>
                    <Send className="w-3.5 h-3.5 text-[#FF4D0D]" />
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
