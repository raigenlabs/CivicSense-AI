/**
 * CivicSense AI - HashComparison Component
 * SECTION 5: Hash Comparison
 * Displays Generated Hash vs Stored Hash on Polygon Ledger with MATCH / MISMATCH / NO REGISTERED HASH badge.
 */

import React, { useState } from 'react';
import { Copy, Check, Hash, CheckCircle2, AlertTriangle, ShieldX } from 'lucide-react';
import { DemoVerificationStatus } from './demoData';

interface HashComparisonProps {
  computedHash: string;
  storedHash: string;
  status: DemoVerificationStatus;
}

export const HashComparison: React.FC<HashComparisonProps> = ({ computedHash, storedHash, status }) => {
  const [copiedComputed, setCopiedComputed] = useState(false);
  const [copiedStored, setCopiedStored] = useState(false);

  const copyToClipboard = (text: string, isComputed: boolean) => {
    navigator.clipboard.writeText(text);
    if (isComputed) {
      setCopiedComputed(true);
      setTimeout(() => setCopiedComputed(false), 2000);
    } else {
      setCopiedStored(true);
      setTimeout(() => setCopiedStored(false), 2000);
    }
  };

  const getStatusBadge = () => {
    switch (status) {
      case 'VERIFIED':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3DBE64]/15 border border-[#3DBE64]/30 text-[#3DBE64] text-xs font-bold font-mono">
            <CheckCircle2 className="w-4 h-4" />
            <span>MATCH ✓</span>
          </div>
        );
      case 'TAMPERED':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5C5C]/15 border border-[#FF5C5C]/30 text-[#FF5C5C] text-xs font-bold font-mono">
            <AlertTriangle className="w-4 h-4" />
            <span>MISMATCH ✖</span>
          </div>
        );
      case 'UNREGISTERED':
      default:
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-500/15 border border-stone-500/30 text-stone-600 dark:text-stone-400 text-xs font-bold font-mono">
            <ShieldX className="w-4 h-4" />
            <span>NO REGISTERED HASH</span>
          </div>
        );
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4">
      <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#999999] flex items-center gap-2">
          <Hash className="w-4 h-4 text-[#FF4D0D]" />
          SECTION 5 • SHA-256 Cryptographic Hash Comparison
        </h3>
        {getStatusBadge()}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Generated Hash Box */}
        <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-[18px] p-4 space-y-2 relative group hover:border-[#FF4D0D]/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-[#6B7280] tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Generated SHA-256 Hash (Uploaded Document)
            </span>
            <button
              onClick={() => copyToClipboard(computedHash, true)}
              className="p-1 rounded-[6px] hover:bg-[#E5E7EB] text-[#6B7280] transition-colors"
              title="Copy computed hash"
            >
              {copiedComputed ? <Check className="w-3.5 h-3.5 text-[#3DBE64]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
          <div className="bg-[#1E1B22] text-[#F3F4F6] p-3 rounded-[12px] font-mono text-[11px] leading-relaxed break-all select-all font-semibold border border-[#374151]">
            {computedHash}
          </div>
        </div>

        {/* Stored Hash Box */}
        <div className={`border rounded-[18px] p-4 space-y-2 relative transition-colors ${
          status === 'VERIFIED'
            ? 'bg-emerald-50/50 border-emerald-200 hover:border-emerald-400'
            : status === 'TAMPERED'
            ? 'bg-rose-50/50 border-rose-200 hover:border-rose-400'
            : 'bg-[#F9FAFB] border-[#E5E7EB]'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-[#6B7280] tracking-wider flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${
                status === 'VERIFIED' ? 'bg-[#3DBE64]' : status === 'TAMPERED' ? 'bg-[#FF5C5C]' : 'bg-stone-400'
              }`} />
              Stored Polygon Smart Contract Hash (Official Record)
            </span>
            {storedHash !== 'No Registered Hash on Polygon' && (
              <button
                onClick={() => copyToClipboard(storedHash, false)}
                className="p-1 rounded-[6px] hover:bg-[#E5E7EB] text-[#6B7280] transition-colors"
                title="Copy stored hash"
              >
                {copiedStored ? <Check className="w-3.5 h-3.5 text-[#3DBE64]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
          <div className="bg-[#1E1B22] text-[#F3F4F6] p-3 rounded-[12px] font-mono text-[11px] leading-relaxed break-all select-all font-semibold border border-[#374151]">
            {storedHash}
          </div>
        </div>
      </div>
    </div>
  );
};
