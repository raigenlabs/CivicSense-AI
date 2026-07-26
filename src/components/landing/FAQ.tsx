/**
 * civic - FAQ Accordions Section
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const faqs = [
    {
      q: 'Is civic free to use?',
      a: 'Yes, citizens can create a profile and check eligibility for government schemes at no cost.'
    },
    {
      q: 'Do I need to upload my Aadhaar or bank details?',
      a: 'No. civic never asks for or stores Aadhaar, PAN, or bank account information. We only use enough information to match you with eligible schemes.'
    },
    {
      q: 'How do I know a policy shown to me is genuine?',
      a: 'Every official policy is hashed and stored on the Polygon blockchain. You can upload any policy PDF and instantly verify whether it\'s authentic or has been tampered with.'
    },
    {
      q: 'What languages does civic support?',
      a: 'Currently Hindi, Marathi, Gujarati, Tamil, and Telugu, with more Indian languages being added.'
    },
    {
      q: 'Can government departments upload their own schemes?',
      a: 'Yes — authorized government officials can upload policies through a dedicated portal, which are then automatically processed, verified, and made available to citizens.'
    },
    {
      q: 'What if I don\'t fully qualify for a scheme?',
      a: 'civic shows you exactly which requirements you meet and which are missing, along with an eligibility score — instead of a simple "not eligible."'
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(prev => prev === idx ? null : idx);
  };

  return (
    <section id="faq" className="bg-[#FFFFFF] py-12 md:py-20 border-b border-[#ECECEC]">
      <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FF4D0D]/10 text-[#FF4D0D] text-xs font-bold uppercase tracking-wider">
            Clear Answers
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#F5F5F5] rounded-[16px] sm:rounded-[20px] border border-[#ECECEC] overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between space-x-3 cursor-pointer focus:outline-none active:bg-[#ECECEC]"
                >
                  <span className="font-bold text-xs sm:text-base text-[#181818] flex items-center">
                    <HelpCircle className="w-4 h-4 text-[#FF4D0D] mr-2 shrink-0" />
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF4D0D] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#666666] shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0 text-xs sm:text-sm text-[#666666] leading-relaxed border-t border-[#ECECEC]/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
