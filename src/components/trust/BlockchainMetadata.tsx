/**
 * CivicSense AI - BlockchainMetadata Component
 * SECTION 6: Blockchain Explorer Panel
 * Designed like Polygonscan / Polygon Explorer with live block data and contract details.
 */

import React from 'react';
import { ExternalLink, Cpu, CheckCircle2, AlertTriangle, ShieldX, Database } from 'lucide-react';
import { VerificationResultData } from './demoData';

interface BlockchainMetadataProps {
  data: VerificationResultData;
}

export const BlockchainMetadata: React.FC<BlockchainMetadataProps> = ({ data }) => {
  const fields = [
    { label: 'Network', value: data.blockchain, code: false },
    { label: 'Status', value: data.status, code: true, isBadge: true },
    { label: 'Smart Contract', value: data.smartContract, code: true },
    { label: 'Block Number', value: `#${data.blockNumber.toLocaleString()}`, code: true },
    { label: 'Transaction Hash', value: data.txHash, code: true },
    { label: 'Timestamp', value: new Date(data.timestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'medium' }), code: false },
    { label: 'Gas Used', value: `${data.gasUsed.toLocaleString()} Gwei`, code: true },
    { label: 'Consensus', value: data.consensus, code: false },
    { label: 'Department', value: data.department, code: false },
    { label: 'Version', value: data.version, code: true },
    { label: 'Node Validator', value: 'Validator-07 (Polygon POS Node)', code: false }
  ];

  return (
    <div className="bg-[#111827] text-white border border-[#1F2937] rounded-[24px] p-5 md:p-6 shadow-[0_12px_40px_rgba(0,0,0,0.3)] space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#1F2937] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-[12px] bg-[#8247E5]/20 border border-[#8247E5]/40 text-[#8247E5] flex items-center justify-center font-bold">
            ⛓
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#8247E5] tracking-widest font-mono">
              SECTION 6 • Polygon Explorer Ledger Inspection
            </span>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              Polygon Smart Contract Ledger Record
            </h3>
          </div>
        </div>

        <a
          href="https://polygonscan.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#1F2937] hover:bg-[#374151] text-xs font-semibold text-[#8247E5] border border-[#374151] transition-all"
        >
          <span>Polygonscan Explorer</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Explorer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {fields.map(f => (
          <div key={f.label} className="bg-[#1F2937]/70 border border-[#374151]/70 rounded-[14px] p-3.5 space-y-1">
            <p className="text-[10px] font-mono uppercase text-[#9CA3AF] font-bold">{f.label}</p>
            {f.isBadge ? (
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                data.status === 'VERIFIED'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : data.status === 'TAMPERED'
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  : 'bg-stone-500/20 text-stone-300 border border-stone-500/30'
              }`}>
                {data.status === 'VERIFIED' && <CheckCircle2 className="w-3 h-3" />}
                {data.status === 'TAMPERED' && <AlertTriangle className="w-3 h-3" />}
                {data.status === 'UNREGISTERED' && <ShieldX className="w-3 h-3" />}
                {f.value}
              </span>
            ) : (
              <p className={`text-xs font-semibold text-white break-all ${f.code ? 'font-mono text-[#D1D5DB]' : ''}`}>
                {f.value}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
