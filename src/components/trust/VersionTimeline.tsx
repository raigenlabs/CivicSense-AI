/**
 * CivicSense AI - VersionTimeline Component
 * SECTION 8: Version Timeline
 * Displays policy evolution from V1 -> V2 -> V3 (Current) and marks the detected document version state.
 */

import React from 'react';
import { GitCommit, CheckCircle2, AlertTriangle, ShieldX, ArrowRight } from 'lucide-react';
import { DemoVerificationStatus } from './demoData';

interface VersionTimelineProps {
  status: DemoVerificationStatus;
  detectedVersion: string;
}

export const VersionTimeline: React.FC<VersionTimelineProps> = ({ status, detectedVersion }) => {
  const versions = [
    {
      v: 'V1',
      date: 'Jan 2024',
      title: 'Initial Gazette Release',
      desc: 'Base scheme parameters registered on Polygon block #18204120',
      isCurrent: false
    },
    {
      v: 'V2',
      date: 'Jul 2024',
      title: 'Eligibility Criteria Update',
      desc: 'Added bank account validation requirement',
      isCurrent: false
    },
    {
      v: 'V3',
      date: 'Jan 2026',
      title: 'Current Official Version',
      desc: 'Latest gazette notice with ₹6,000 support structure',
      isCurrent: true
    }
  ];

  return (
    <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4">
      <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#999999] flex items-center gap-2">
          <GitCommit className="w-4 h-4 text-[#FF4D0D]" />
          SECTION 8 • Policy Version History & Lineage
        </h3>
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
          status === 'VERIFIED'
            ? 'bg-[#3DBE64]/15 text-[#3DBE64] border border-[#3DBE64]/30'
            : status === 'TAMPERED'
            ? 'bg-[#FF5C5C]/15 text-[#FF5C5C] border border-[#FF5C5C]/30'
            : 'bg-stone-200 text-stone-700 border border-stone-300'
        }`}>
          {status === 'VERIFIED' && <CheckCircle2 className="w-3.5 h-3.5" />}
          {status === 'TAMPERED' && <AlertTriangle className="w-3.5 h-3.5" />}
          {status === 'UNREGISTERED' && <ShieldX className="w-3.5 h-3.5" />}
          {status === 'VERIFIED' ? 'Current Official Version (V3)' : status === 'TAMPERED' ? 'Unknown Version (Tampered)' : 'Unregistered Version'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
        {versions.map((ver, idx) => {
          const isDetected = status === 'VERIFIED' && ver.v === 'V3';
          return (
            <div
              key={ver.v}
              className={`p-4 rounded-[18px] border relative transition-all ${
                isDetected
                  ? 'bg-emerald-50/70 border-emerald-400 ring-2 ring-emerald-400/30 shadow-sm'
                  : ver.isCurrent
                  ? 'bg-[#F9FAFB] border-[#E5E7EB]'
                  : 'bg-[#FAF9F5] border-[#EAE6DF]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                  ver.isCurrent ? 'bg-[#FF4D0D] text-white' : 'bg-stone-200 text-stone-700'
                }`}>
                  {ver.v}
                </span>
                <span className="text-[10px] font-mono text-[#888888] font-semibold">{ver.date}</span>
              </div>

              <h4 className="text-xs font-bold text-[#181818] mb-1">{ver.title}</h4>
              <p className="text-[11px] text-[#666666] leading-snug">{ver.desc}</p>

              {isDetected && (
                <div className="mt-3 pt-2 border-t border-emerald-200 text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Uploaded Document Matches This Version Exactly
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
