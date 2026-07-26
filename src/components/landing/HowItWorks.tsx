/**
 * civic - How It Works Section
 */

import React from 'react';
import { UserCheck, MessageSquare, Cpu, CheckCircle, FileCheck2 } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Tell Us About You',
      desc: 'Create a quick profile: age, occupation, income, state, and category. No Aadhaar, no PAN, no bank details required. Ever.',
      icon: UserCheck
    },
    {
      num: '02',
      title: 'Ask Anything, Naturally',
      desc: 'Type or speak your question — "Am I eligible for PM Kisan?" or "Schemes for farmers in Madhya Pradesh?" No forms, no dropdowns.',
      icon: MessageSquare
    },
    {
      num: '03',
      title: 'AI Agents Get to Work',
      desc: 'Behind the scenes, a Coordinator Agent routes your question to specialized AI agents — Policy, Eligibility, Recommendation, Translation, and Verification.',
      icon: Cpu
    },
    {
      num: '04',
      title: 'Get Verified Answers',
      desc: 'Receive a plain-language explanation, your eligibility score, missing documents (if any), and a blockchain-verified trust badge.',
      icon: CheckCircle
    },
    {
      num: '05',
      title: 'Apply With Confidence',
      desc: 'Follow an AI-generated step-by-step application roadmap, track your progress, and get reminders before closing deadlines.',
      icon: FileCheck2
    }
  ];

  return (
    <section id="how-it-works" className="bg-[#F5F5F5] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF4D0D]/10 text-[#FF4D0D] text-xs font-extrabold uppercase tracking-wider">
            Simple 5-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            How civic Works
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium max-w-2xl mx-auto">
            From your first question to your final application — in five simple steps.
          </p>
        </div>

        {/* Stepper Timeline - Fully Mobile & Desktop Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative">
          {steps.map((step) => {
            const IconComp = step.icon;
            return (
              <div
                key={step.num}
                className="group bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-5 sm:p-6 border border-[#ECECEC] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] space-y-3 flex flex-col justify-between relative hover:border-[#FF4D0D]/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-xs font-black text-[#FF4D0D] bg-[#FF4D0D]/10 px-3 py-1 rounded-full border border-[#FF4D0D]/20">
                      Step {step.num}
                    </span>
                    <div className="w-8 h-8 rounded-[10px] bg-[#F5F5F5] text-[#FF4D0D] flex items-center justify-center group-hover:bg-[#FF4D0D] group-hover:text-white transition-colors duration-300">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-extrabold text-sm sm:text-base text-[#181818] mb-2 tracking-tight">{step.title}</h3>
                  <p className="text-xs text-[#666666] leading-relaxed font-normal">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
