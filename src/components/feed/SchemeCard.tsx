/**
 * CivicSense AI - SchemeCard Component
 * Reusable card following design system tokens (#FFFFFF light or #1E1B22 hero dark card)
 * With verified blockchain checkmark badge, edit pencil quick action, and personalization score
 */

import React from 'react';
import { ShieldCheck, Pencil, Bookmark, ArrowRight, FileText, CheckCircle2 } from 'lucide-react';
import { PolicyScheme } from '../../types';
import { useApp } from '../../context/AppContext';

interface SchemeCardProps {
  policy: PolicyScheme;
  matchScore?: number;
  matchReason?: string;
  isFeatured?: boolean;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({
  policy,
  matchScore,
  matchReason,
  isFeatured = false
}) => {
  const { openSchemeInChatbot, savedPolicyIds, toggleSavePolicy } = useApp();
  const isSaved = savedPolicyIds.includes(policy.id);

  const cardBgClass = isFeatured
    ? 'bg-[#1E1B22] text-white shadow-[0_10px_30px_rgba(0,0,0,0.15)] border border-[#333333]'
    : 'bg-[#FFFFFF] text-[#181818] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#ECECEC]';

  const textSecClass = isFeatured ? 'text-[#999999]' : 'text-[#666666]';
  const pillBgClass = isFeatured ? 'bg-[#333333] text-[#FFFFFF]' : 'bg-[#F5F5F5] text-[#181818]';

  return (
    <div
      onClick={() => openSchemeInChatbot(policy.id)}
      className={`rounded-[24px] p-6 transition-all duration-250 ease-out hover:-translate-y-1 cursor-pointer relative group flex flex-col justify-between ${cardBgClass}`}
    >
      {/* Top Bar: Department / Category & Right Actions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className={`text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${pillBgClass}`}>
              {policy.category}
            </span>
            {matchScore && matchScore >= 80 && (
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#3DBE64]/15 text-[#3DBE64] flex items-center">
                <CheckCircle2 className="w-3 h-3 mr-1" /> {matchScore}% Match
              </span>
            )}
          </div>

          {/* Right Status Icons: Verified checkmark + Edit/Pencil icon */}
          <div className="flex items-center space-x-2" onClick={e => e.stopPropagation()}>
            {/* Blockchain Verified Checkmark */}
            <div
              className="w-8 h-8 rounded-full bg-[#3DBE64]/10 border border-[#3DBE64]/30 flex items-center justify-center text-[#3DBE64]"
              title="Verified on Polygon Smart Contract Ledger"
            >
              <ShieldCheck className="w-4 h-4" />
            </div>

            {/* Quick Edit/Pencil icon */}
            <button
              onClick={() => openSchemeInChatbot(policy.id)}
              className="w-8 h-8 rounded-full bg-[#F5F5F5] dark:bg-[#333333] text-[#181818] dark:text-white flex items-center justify-center hover:bg-[#FF4D0D] hover:text-white transition-colors"
              title="Open AI Summary & Action Plan"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>

            {/* Save Bookmark */}
            <button
              onClick={() => toggleSavePolicy(policy.id)}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                isSaved
                  ? 'bg-[#FF4D0D] text-white'
                  : 'bg-[#F5F5F5] dark:bg-[#333333] text-[#666666] hover:text-[#181818]'
              }`}
              title={isSaved ? 'Remove from saved' : 'Save policy'}
            >
              <Bookmark className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scheme Illustration Header Placeholder */}
        <div className={`w-full h-32 rounded-[16px] mb-4 flex items-center justify-center relative overflow-hidden ${
          isFeatured ? 'bg-linear-to-r from-[#2A2530] to-[#1A1820]' : 'bg-[#F5F5F5]'
        }`}>
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FF4D0D_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="flex items-center space-x-3 z-10">
            <div className="w-12 h-12 rounded-[12px] bg-[#FF4D0D]/15 text-[#FF4D0D] flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className={`text-xs font-bold ${isFeatured ? 'text-white' : 'text-[#181818]'}`}>{policy.department}</p>
              <p className="text-[10px] text-[#FF4D0D] font-semibold">Official Policy Document • v{policy.version}.0</p>
            </div>
          </div>
        </div>

        {/* Scheme Title */}
        <h3 className={`text-lg font-bold mb-2 line-clamp-2 ${isFeatured ? 'text-white' : 'text-[#181818]'}`}>
          {policy.title}
        </h3>

        {/* Description */}
        <p className={`text-xs leading-relaxed mb-4 line-clamp-3 ${textSecClass}`}>
          {policy.shortDescription}
        </p>

        {/* Personalized match reason if available */}
        {matchReason && (
          <div className="mb-4 p-2.5 rounded-[12px] bg-[#FF4D0D]/10 border border-[#FF4D0D]/20 text-[11px] text-[#FF4D0D] font-medium">
            💡 {matchReason}
          </div>
        )}
      </div>

      {/* Footer Benefits & Action CTA */}
      <div className="pt-4 border-t border-[#ECECEC]/20 flex items-center justify-between">
        <div className="text-left">
          <p className="text-[10px] uppercase tracking-wider font-bold text-[#999999]">Max Benefits</p>
          <p className={`text-xs font-bold ${isFeatured ? 'text-white' : 'text-[#181818]'}`}>
            {policy.benefits[0] || 'Government Subsidy'}
          </p>
        </div>

        <span className="text-xs font-bold text-[#FF4D0D] group-hover:translate-x-1 transition-transform flex items-center">
          Explore Scheme <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </span>
      </div>
    </div>
  );
};
