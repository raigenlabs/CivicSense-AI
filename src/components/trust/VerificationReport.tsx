/**
 * CivicSense AI - VerificationReport Component
 * SECTION 7: Verification Report
 * Structured table/grid showing complete audit parameters color-coded by row.
 */

import React from 'react';
import { FileText, ShieldCheck, Check, AlertCircle, HelpCircle } from 'lucide-react';
import { VerificationResultData } from './demoData';

interface VerificationReportProps {
  data: VerificationResultData;
}

export const VerificationReport: React.FC<VerificationReportProps> = ({ data }) => {
  const rows = [
    { label: 'Verification Status', value: data.status, statusType: data.status === 'VERIFIED' ? 'pass' : data.status === 'TAMPERED' ? 'fail' : 'neutral' },
    { label: 'Trust Score', value: `${data.trustScore}%`, statusType: data.trustScore === 100 ? 'pass' : data.trustScore > 0 ? 'fail' : 'neutral' },
    { label: 'Policy Version Detected', value: data.version, statusType: data.version === 'V3' ? 'pass' : data.version === 'Unknown' ? 'fail' : 'neutral' },
    { label: 'Cryptographic Hash Match', value: data.hashMatch, statusType: data.hashMatch === 'YES' ? 'pass' : data.hashMatch === 'NO' ? 'fail' : 'neutral' },
    { label: 'Document Integrity Status', value: data.integrity, statusType: data.integrity === 'INTACT' ? 'pass' : data.integrity === 'FAILED' ? 'fail' : 'neutral' },
    { label: 'Risk Level Assessment', value: data.risk, statusType: data.risk === 'NONE' ? 'pass' : data.risk === 'CRITICAL' ? 'fail' : 'neutral' },
    { label: 'Verification Timestamp', value: new Date(data.timestamp).toLocaleString('en-IN'), statusType: 'normal' },
    { label: 'Blockchain Network', value: data.blockchain, statusType: 'normal' },
    { label: 'Issuing Department', value: data.department, statusType: 'normal' },
    { label: 'Document Type', value: data.docType, statusType: 'normal' },
    { label: 'Document Classification', value: data.classification, statusType: 'normal' }
  ];

  return (
    <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4">
      <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#999999] flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#FF4D0D]" />
          SECTION 7 • Official Blockchain Verification Audit Report
        </h3>
        <span className="text-[10px] font-mono bg-[#FF4D0D]/10 text-[#FF4D0D] px-2.5 py-1 rounded-full font-bold">
          Immutable Audit Log
        </span>
      </div>

      <div className="overflow-x-auto rounded-[16px] border border-[#EEEEEE]">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#F8F9FA] text-[#666666] font-bold border-b border-[#EEEEEE]">
              <th className="py-3 px-4">Audit Parameter</th>
              <th className="py-3 px-4">Ledger Finding / Value</th>
              <th className="py-3 px-4 text-right">Result Indicator</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F0F0]">
            {rows.map((row, i) => {
              let rowStyle = 'hover:bg-[#FAFAFA]';
              let badgeStyle = 'bg-stone-100 text-stone-700 border-stone-200';
              let icon = <HelpCircle className="w-3.5 h-3.5" />;

              if (row.statusType === 'pass') {
                rowStyle = 'bg-emerald-50/30 hover:bg-emerald-50/60';
                badgeStyle = 'bg-emerald-500/15 text-emerald-700 border-emerald-300';
                icon = <Check className="w-3.5 h-3.5 text-emerald-600" />;
              } else if (row.statusType === 'fail') {
                rowStyle = 'bg-rose-50/30 hover:bg-rose-50/60';
                badgeStyle = 'bg-rose-500/15 text-rose-700 border-rose-300';
                icon = <AlertCircle className="w-3.5 h-3.5 text-rose-600" />;
              }

              return (
                <tr key={row.label} className={`transition-colors ${rowStyle}`}>
                  <td className="py-3 px-4 font-bold text-[#333333]">{row.label}</td>
                  <td className="py-3 px-4 font-mono text-[#181818] font-semibold">{row.value}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${badgeStyle}`}>
                      {icon}
                      {row.statusType === 'pass' ? 'PASSED' : row.statusType === 'fail' ? 'FAILED' : 'INFO'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
