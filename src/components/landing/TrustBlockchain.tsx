/**
 * civic - Trust & Blockchain Section
 */

import React from 'react';
import { ShieldCheck, Zap, DollarSign, History } from 'lucide-react';

export const TrustBlockchainSection: React.FC = () => {
  return (
    <section id="trust-blockchain" className="bg-[#FFFFFF] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#3DBE64]/10 border border-[#3DBE64]/20 text-[#3DBE64] text-xs font-extrabold uppercase tracking-wider">
            Polygon Blockchain Verification
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Every Document, Verified. Every Time.
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium leading-relaxed max-w-2xl mx-auto">
            Fake circulars and tampered PDFs spread fast — especially on social media. civic stamps every official government policy with a cryptographic fingerprint (SHA-256) and stores it permanently on the Polygon blockchain. No one can quietly alter a policy once published.
          </p>
        </div>

        {/* 3-Step Visual */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group bg-[#F5F5F5] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#ECECEC] space-y-3.5 hover:border-[#FF4D0D]/40 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5">
            <div className="w-10 h-10 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-extrabold text-sm shadow-xs group-hover:scale-105 transition-transform duration-300">
              1
            </div>
            <h3 className="font-extrabold text-base sm:text-lg text-[#181818] tracking-tight">1) Upload Policy PDF</h3>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
              Upload any government circular or policy document PDF you received via WhatsApp or email.
            </p>
          </div>

          <div className="group bg-[#F5F5F5] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#ECECEC] space-y-3.5 hover:border-[#FF4D0D]/40 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5">
            <div className="w-10 h-10 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-extrabold text-sm shadow-xs group-hover:scale-105 transition-transform duration-300">
              2
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-base sm:text-lg text-[#181818] tracking-tight">2) SHA-256 Hash Check</h3>
              <span className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#ECECEC] text-[#444444]">
                0x7a3f...829b
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
              civic generates its digital fingerprint and matches it live against the Polygon blockchain ledger.
            </p>
          </div>

          <div className="group bg-[#F5F5F5] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#ECECEC] space-y-3.5 hover:border-[#3DBE64]/50 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5">
            <div className="w-10 h-10 rounded-[14px] bg-[#3DBE64] text-white flex items-center justify-center font-extrabold text-sm shadow-xs group-hover:scale-105 transition-transform duration-300">
              3
            </div>
            <h3 className="font-extrabold text-base sm:text-lg text-[#181818] tracking-tight">3) Instant Verification</h3>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
              Get an instant result: <span className="text-[#3DBE64] font-bold bg-[#3DBE64]/10 px-1.5 py-0.5 rounded">✅ Verified &amp; Authentic</span>, or <span className="text-[#FF5C5C] font-bold bg-[#FF5C5C]/10 px-1.5 py-0.5 rounded">⚠️ Tampered / Unofficial</span>.
            </p>
          </div>
        </div>

        {/* Mini List */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-extrabold text-[#181818] pt-1">
          <span className="flex items-center"><ShieldCheck className="w-4 h-4 text-[#3DBE64] mr-1.5 shrink-0" /> 🔒 Immutable Ledger</span>
          <span className="flex items-center"><Zap className="w-4 h-4 text-[#FF4D0D] mr-1.5 shrink-0" /> ⚡ Real-Time Proof</span>
          <span className="flex items-center"><DollarSign className="w-4 h-4 text-[#3DBE64] mr-1.5 shrink-0" /> 💸 Zero Cost to Citizen</span>
          <span className="flex items-center"><History className="w-4 h-4 text-[#FF4D0D] mr-1.5 shrink-0" /> 🕰️ Version Timeline</span>
        </div>

        {/* Trust Dashboard Line */}
        <div className="bg-[#1E1B22] text-white rounded-[22px] p-5 sm:p-6 border border-[#333333] text-center shadow-md relative overflow-hidden">
          <p className="text-xs sm:text-sm font-semibold leading-relaxed max-w-3xl mx-auto">
            Every scheme gets an interactive Trust Card showing verification status, active version number, issuing ministry, Polygon blockchain transaction hash, and a plain-language explanation of authenticity.
          </p>
        </div>
      </div>
    </section>
  );
};
