/**
 * civic - Multi-Agent Architecture Section
 */

import React from 'react';
import { Compass, BookOpen, CheckCircle, Target, Languages, ShieldCheck, Sparkles } from 'lucide-react';

export const AIAgentsSection: React.FC = () => {
  const agents = [
    {
      icon: Compass,
      title: '🧭 Coordinator Agent',
      tag: 'Orchestrator',
      desc: 'The project manager. Understands your intent, breaks it into tasks, and merges results from every specialist agent into one seamless answer.'
    },
    {
      icon: BookOpen,
      title: '📘 Policy Agent',
      tag: 'Legal Simplifier',
      desc: 'The government policy expert. Generates summaries, simplifies legal language, and extracts benefits, documents, and FAQs.'
    },
    {
      icon: CheckCircle,
      title: '✅ Eligibility Agent',
      tag: 'Rule Engine',
      desc: "Matches your profile against policy rules to instantly determine if you're eligible, almost eligible, or not eligible — with mathematical accuracy."
    },
    {
      icon: Target,
      title: '🎯 Recommendation Agent',
      tag: 'Matching AI',
      desc: 'Ranks every scheme in the database by relevance to you, surfacing the highest-value matches first.'
    },
    {
      icon: Languages,
      title: '🌐 Translation Agent',
      tag: 'Linguistic Engine',
      desc: 'Converts AI-simplified explanations into Hindi, Marathi, Gujarati, Tamil, Telugu, and more — never translating raw legal PDFs directly.'
    },
    {
      icon: ShieldCheck,
      title: '🔐 Verification Agent',
      tag: 'Trust Guard',
      desc: "Coordinates cryptographic blockchain checks on Polygon to confirm a document's authenticity, version, and trust status."
    }
  ];

  return (
    <section id="ai-agents" className="relative bg-[#1E1B22] text-white py-14 md:py-24 border-b border-[#333333] overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#FF4D0D]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF4D0D]/20 border border-[#FF4D0D]/30 text-[#FF4D0D] text-xs font-extrabold uppercase tracking-wider">
            Multi-Agent AI Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Powered by 6 Specialized AI Agents — Working in Parallel
          </h2>
          <p className="text-xs sm:text-base text-[#CCCCCC] font-medium leading-relaxed max-w-2xl mx-auto">
            Most tools send every question to a single general AI model. civic operates like a specialized team — where a Coordinator Agent delegates your request to specialized AI experts, delivering accurate, multi-faceted answers in parallel.
          </p>
        </div>

        {/* Agent Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {agents.map((ag, i) => {
            const IconComp = ag.icon;
            return (
              <div
                key={i}
                className="group bg-[#2A2730] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#444444] space-y-4 hover:border-[#FF4D0D] transition-all duration-300 shadow-md hover:shadow-[0_10px_30px_rgba(255,77,13,0.15)] flex flex-col justify-between hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform duration-300">
                      <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#1E1B22] text-[#FF4D0D] border border-[#FF4D0D]/30">
                      {ag.tag}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight">{ag.title}</h3>
                  <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed font-normal">{ag.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Callout */}
        <div className="bg-[#2A2730] rounded-[22px] p-5 sm:p-6 border border-[#FF4D0D]/40 text-center shadow-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF4D0D] via-[#FF7A00] to-[#3DBE64]" />
          <p className="text-xs sm:text-sm font-extrabold text-white flex items-center justify-center flex-wrap gap-2.5">
            <Sparkles className="w-4 h-4 text-[#FF4D0D] shrink-0 animate-pulse" />
            <span>One complex question — "Explain this scheme in Hindi, check my eligibility, and verify this PDF" — triggers all six agents working in parallel, delivering one unified answer in seconds.</span>
          </p>
        </div>
      </div>
    </section>
  );
};
