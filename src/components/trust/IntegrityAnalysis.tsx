/**
 * CivicSense AI - IntegrityAnalysis Component
 * SECTION 9: Integrity Analysis Checklist
 * Checklist of verification status points (Verified vs Tampered vs Unregistered).
 */

import React from 'react';
import { ShieldCheck, Check, X, Disc } from 'lucide-react';
import { DemoVerificationStatus } from './demoData';

interface IntegrityAnalysisProps {
  status: DemoVerificationStatus;
}

export const IntegrityAnalysis: React.FC<IntegrityAnalysisProps> = ({ status }) => {
  const verifiedPoints = [
    { text: 'Text Unchanged', desc: 'All characters and numerical values match gazette record 100%' },
    { text: 'Official Department', desc: 'Ministry of Agriculture & Farmers Welfare signature verified' },
    { text: 'Latest Version', desc: 'Document matches active policy Version 3' },
    { text: 'Blockchain Match', desc: 'SHA-256 hash verified on Polygon smart contract block #19842921' }
  ];

  const tamperedPoints = [
    { text: 'Monetary Value Modified', desc: 'Support amount altered from ₹6,000 to ₹60,000' },
    { text: 'Hash Mismatch', desc: 'Computed SHA-256 hash does not match anchored ledger hash' },
    { text: 'Integrity Failed', desc: 'Cryptographic signature verification broken' },
    { text: 'Blockchain Verification Failed', desc: 'Document flagged as unauthorized tampered copy' }
  ];

  const unregisteredPoints = [
    { text: 'Document Not Found', desc: 'No matching policy record located in state directory' },
    { text: 'No Blockchain Record', desc: 'SHA-256 fingerprint has not been registered on Polygon' },
    { text: 'Verification Impossible', desc: 'Cannot confirm official government issuance' }
  ];

  const renderContent = () => {
    switch (status) {
      case 'VERIFIED':
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              Verified Document Integrity Checks (Pass)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {verifiedPoints.map(p => (
                <div key={p.text} className="bg-emerald-50/60 border border-emerald-200 rounded-[14px] p-3 flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-950">{p.text}</p>
                    <p className="text-[11px] text-emerald-800/80 leading-snug">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'TAMPERED':
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
              Tampered Document Failures (Critical Risk)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tamperedPoints.map(p => (
                <div key={p.text} className="bg-rose-50/60 border border-rose-200 rounded-[14px] p-3 flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-rose-950">{p.text}</p>
                    <p className="text-[11px] text-rose-800/80 leading-snug">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'UNREGISTERED':
      default:
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-stone-700 dark:text-stone-300 font-bold text-xs uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-stone-400" />
              Unregistered Document Assessment
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {unregisteredPoints.map(p => (
                <div key={p.text} className="bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-[14px] p-3 flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-stone-300 dark:bg-stone-600 text-stone-700 dark:text-stone-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Disc className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-900 dark:text-stone-100">{p.text}</p>
                    <p className="text-[11px] text-stone-600 dark:text-stone-400 leading-snug">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4">
      <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#999999] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#FF4D0D]" />
          SECTION 9 • Document Integrity & Authenticity Analysis
        </h3>
      </div>
      {renderContent()}
    </div>
  );
};
