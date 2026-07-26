/**
 * CivicSense AI - TamperDiff Component
 * SECTION 10: Tamper Difference
 * Displays original vs uploaded value comparison table when a tampered file (e.g. fakescheme.pdf) is detected.
 */

import React from 'react';
import { AlertTriangle, ArrowRight, ShieldAlert, FileText } from 'lucide-react';
import { TamperDiffDetail } from './demoData';

interface TamperDiffProps {
  diff?: TamperDiffDetail;
}

export const TamperDiff: React.FC<TamperDiffProps> = ({ diff }) => {
  if (!diff) return null;

  return (
    <div className="bg-rose-950 text-rose-50 border-2 border-rose-500 rounded-[24px] p-5 md:p-6 shadow-[0_10px_35px_rgba(244,63,94,0.25)] space-y-4 animate-fadeIn">
      <div className="flex items-center justify-between border-b border-rose-800 pb-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-400 animate-bounce" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300">
            SECTION 10 • Detected Document Tampering & Field Alterations
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-rose-500 text-white font-bold text-xs uppercase tracking-wider font-mono">
          Severity: {diff.severity}
        </span>
      </div>

      <p className="text-xs text-rose-200 leading-relaxed">
        The cryptographic scanner has identified unauthorized edits between the official government policy record anchored on Polygon and the uploaded PDF document.
      </p>

      {/* Side-by-Side Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-rose-900/60 p-4 rounded-[18px] border border-rose-700/60 items-center">
        {/* Field */}
        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase text-rose-300 font-bold">Target Policy Field</span>
          <p className="text-sm font-bold text-white flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-rose-400" />
            {diff.field}
          </p>
        </div>

        {/* Original */}
        <div className="space-y-1 bg-emerald-950/80 p-3 rounded-[12px] border border-emerald-500/40">
          <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">Original Official Value</span>
          <p className="text-base font-extrabold text-emerald-300 font-mono">
            {diff.original}
          </p>
        </div>

        {/* Uploaded */}
        <div className="space-y-1 bg-rose-950/90 p-3 rounded-[12px] border-2 border-rose-500 animate-pulse">
          <span className="text-[10px] font-mono uppercase text-rose-400 font-bold">Uploaded Modified Value</span>
          <p className="text-base font-extrabold text-rose-200 line-through decoration-rose-500 font-mono">
            {diff.uploaded}
          </p>
        </div>

        {/* Difference */}
        <div className="space-y-1 bg-amber-950/80 p-3 rounded-[12px] border border-amber-500/40">
          <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">Audit Difference</span>
          <p className="text-xs font-bold text-amber-200">
            {diff.difference}
          </p>
        </div>
      </div>
    </div>
  );
};
