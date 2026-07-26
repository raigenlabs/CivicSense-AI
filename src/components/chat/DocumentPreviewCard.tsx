/**
 * CivicSense AI - DocumentPreviewCard Component
 * Displays uploaded document preview, size, upload time, and asynchronous [ Verify ] button.
 * Renders Polygon Smart Contract Verification Report for all 4 Trust States.
 */

import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  Clock,
  Info,
  RefreshCw,
  Sparkles,
  Search,
  X
} from 'lucide-react';
import { BlockchainVerificationCard, VerificationStatus } from '../../types';

export interface UploadedDocState {
  name: string;
  sizeFormatted: string;
  mimeType: string;
  base64: string;
  textSnippet: string;
  uploadedAt: string;
  verificationResult?: BlockchainVerificationCard;
}

interface DocumentPreviewCardProps {
  uploadedDoc: UploadedDocState;
  onVerify: () => Promise<void>;
  isVerifying: boolean;
  onRemove?: () => void;
  activeTrustStatus?: VerificationStatus;
}

export const DocumentPreviewCard: React.FC<DocumentPreviewCardProps> = ({
  uploadedDoc,
  onVerify,
  isVerifying,
  onRemove,
  activeTrustStatus
}) => {
  const [copiedTx, setCopiedTx] = useState<boolean>(false);

  const card = uploadedDoc.verificationResult;

  const copyTxHash = (txHash: string) => {
    navigator.clipboard.writeText(txHash);
    setCopiedTx(true);
    setTimeout(() => setCopiedTx(false), 2000);
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[20px] p-4 md:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] mb-4 transition-all">
      {/* Upper Document Info Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0F0F0] pb-3.5">
        <div className="flex items-start space-x-3 min-w-0">
          <div className="w-10 h-10 rounded-[12px] bg-[#FF4D0D]/10 text-[#FF4D0D] flex items-center justify-center shrink-0 font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-2">
              <h3 className="font-bold text-sm text-[#181818] truncate max-w-xs md:max-w-md">
                {uploadedDoc.name}
              </h3>
              <span className="text-[10px] uppercase font-bold bg-[#F5F5F5] text-[#666666] px-2 py-0.5 rounded-full shrink-0">
                {uploadedDoc.mimeType.includes('pdf') ? 'PDF Document' : 'Scanned Copy'}
              </span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-[#888888] mt-0.5">
              <span>Size: {uploadedDoc.sizeFormatted || '2.4 MB'}</span>
              <span>•</span>
              <span className="flex items-center">
                <Clock className="w-3 h-3 mr-1" /> {uploadedDoc.uploadedAt}
              </span>
            </div>
          </div>
        </div>

        {/* Action Button & Trust Badge */}
        <div className="flex items-center space-x-2 self-start sm:self-auto shrink-0">
          {!card && (
            <button
              onClick={onVerify}
              disabled={isVerifying}
              className="px-4 py-2 rounded-[12px] bg-[#181818] hover:bg-[#333333] text-white text-xs font-bold flex items-center space-x-1.5 transition-all shadow-sm active:scale-95 disabled:opacity-50"
            >
              {isVerifying ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#FF4D0D]" />
                  <span>Verifying on Polygon...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#3DBE64]" />
                  <span>Verify Document</span>
                </>
              )}
            </button>
          )}

          {onRemove && (
            <button
              onClick={onRemove}
              className="w-8 h-8 rounded-[10px] bg-[#F5F5F5] hover:bg-[#ECECEC] text-[#666666] hover:text-[#181818] flex items-center justify-center transition-colors"
              title="Remove document"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Verification Status Card Body */}
      {isVerifying && (
        <div className="mt-3 bg-[#F9F9FB] rounded-[16px] p-4 border border-[#ECECEC] text-xs flex items-center space-x-3 animate-pulse">
          <div className="w-8 h-8 rounded-full bg-[#3DBE64]/20 text-[#3DBE64] flex items-center justify-center shrink-0">
            <RefreshCw className="w-4 h-4 animate-spin" />
          </div>
          <div>
            <p className="font-bold text-[#181818]">Querying Polygon Smart Contract Hash Ledger...</p>
            <p className="text-[#666666] text-[11px]">Computing SHA-256 binary hash & matching against official government nodes.</p>
          </div>
        </div>
      )}

      {card && (
        <div className="mt-3.5 space-y-3">
          {/* STATE 1: LATEST OFFICIAL VERSION (GREEN 🟢) */}
          {(card.status === 'LATEST_OFFICIAL' || card.status === 'VERIFIED') && (
            <div className="bg-[#3DBE64]/10 border border-[#3DBE64]/30 rounded-[16px] p-4 text-xs space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3DBE64] animate-ping" />
                  <span className="font-bold text-[#208840] uppercase tracking-wider text-[11px] flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-1 text-[#3DBE64]" /> Official | Latest Version (100% Trust Score)
                  </span>
                </div>
                <span className="text-[10px] bg-[#3DBE64]/20 text-[#208840] font-bold px-2 py-0.5 rounded-full">
                  Polygon Verified
                </span>
              </div>

              <p className="text-[#181818] font-medium leading-relaxed">
                {card.details}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#555555] pt-1 border-t border-[#3DBE64]/20">
                <span>Block: <strong>#{card.blockNumber}</strong></span>
                <span>•</span>
                <span className="flex items-center font-mono">
                  Tx: {card.ledgerTxId.substring(0, 10)}...{card.ledgerTxId.substring(card.ledgerTxId.length - 6)}
                  <button onClick={() => copyTxHash(card.ledgerTxId)} className="ml-1 text-[#3DBE64] hover:underline">
                    {copiedTx ? <Check className="w-3 h-3 inline" /> : <Copy className="w-3 h-3 inline" />}
                  </button>
                </span>
                {card.polygonExplorerUrl && (
                  <>
                    <span>•</span>
                    <a
                      href={card.polygonExplorerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FF4D0D] font-bold hover:underline inline-flex items-center"
                    >
                      Polygonscan <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </>
                )}
              </div>
            </div>
          )}

          {/* STATE 2: OLDER OFFICIAL VERSION (YELLOW 🟡) */}
          {card.status === 'OLDER_OFFICIAL' && (
            <div className="bg-[#FFB800]/10 border border-[#FFB800]/40 rounded-[16px] p-4 text-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFB800]" />
                  <span className="font-bold text-[#B28000] uppercase tracking-wider text-[11px] flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-1 text-[#FFB800]" /> Official | Outdated Version (90% Trust Score)
                  </span>
                </div>
                <span className="text-[10px] bg-[#FFB800]/20 text-[#805C00] font-bold px-2 py-0.5 rounded-full">
                  Uploaded: v{card.versionDetected} → Active: v{card.latestVersion}
                </span>
              </div>

              <p className="text-[#181818] font-medium leading-relaxed">
                {card.details}
              </p>

              {card.aiVersionDiff && (
                <div className="bg-white/80 rounded-[12px] p-3 border border-[#FFB800]/30 space-y-1">
                  <p className="font-bold text-[#805C00] text-[11px] flex items-center">
                    <Sparkles className="w-3.5 h-3.5 mr-1 text-[#FF4D0D]" /> What Changed in Version {card.latestVersion}:
                  </p>
                  <p className="text-[#333333] text-[11px] leading-relaxed">
                    {card.aiVersionDiff}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#666666] pt-1 border-t border-[#FFB800]/20">
                <span>Polygon Tx: <strong className="font-mono">{card.ledgerTxId.substring(0, 12)}...</strong></span>
                {card.polygonExplorerUrl && (
                  <a
                    href={card.polygonExplorerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FF4D0D] font-bold hover:underline inline-flex items-center"
                  >
                    View on Polygonscan <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* STATE 3: MODIFIED / TAMPERED (RED 🔴) */}
          {card.status === 'TAMPERED' && (
            <div className="bg-[#FF5C5C]/10 border border-[#FF5C5C]/30 rounded-[16px] p-4 text-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5C5C] animate-ping" />
                  <span className="font-bold text-[#D32F2F] uppercase tracking-wider text-[11px] flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-1 text-[#FF5C5C]" /> Verification Failed | Discrepancies Detected (0% Trust)
                  </span>
                </div>
                <span className="text-[10px] bg-[#FF5C5C]/20 text-[#D32F2F] font-bold px-2 py-0.5 rounded-full">
                  Hash Mismatch
                </span>
              </div>

              <p className="text-[#181818] font-medium leading-relaxed">
                {card.details}
              </p>

              {card.aiDifferences && card.aiDifferences.length > 0 && (
                <div className="bg-white rounded-[12px] p-3 border border-[#FF5C5C]/30 space-y-2">
                  <p className="font-bold text-[#D32F2F] text-[11px] uppercase tracking-wider">
                    ⚡ Compare with Official Version Records:
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px] border-collapse">
                      <thead>
                        <tr className="border-b border-[#ECECEC] text-[#888888] font-semibold">
                          <th className="pb-1.5 font-semibold">Policy Attribute</th>
                          <th className="pb-1.5 font-semibold text-[#FF5C5C]">Uploaded Copy</th>
                          <th className="pb-1.5 font-semibold text-[#3DBE64]">Official Record</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0F0F0]">
                        {card.aiDifferences.map((diff, idx) => (
                          <tr key={idx} className="hover:bg-[#F9F9F9]">
                            <td className="py-1.5 font-medium text-[#181818]">{diff.field}</td>
                            <td className="py-1.5 font-bold text-[#FF5C5C] bg-[#FF5C5C]/5 px-1.5 rounded">{diff.uploadedValue}</td>
                            <td className="py-1.5 font-bold text-[#208840] bg-[#3DBE64]/5 px-1.5 rounded">{diff.officialValue}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STATE 4: NOT REGISTERED / UNSUPPORTED (GRAY ⚪) */}
          {(card.status === 'NOT_REGISTERED' || card.status === 'NOT_FOUND') && (
            <div className="bg-[#F5F5F5] border border-[#E0E0E0] rounded-[16px] p-4 text-xs space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#999999]" />
                  <span className="font-bold text-[#666666] uppercase tracking-wider text-[11px] flex items-center">
                    <Info className="w-4 h-4 mr-1 text-[#666666]" /> Verification Unavailable (Unregistered)
                  </span>
                </div>
                <span className="text-[10px] bg-[#E0E0E0] text-[#555555] font-bold px-2 py-0.5 rounded-full">
                  Not On Chain
                </span>
              </div>

              <p className="text-[#333333] leading-relaxed">
                {card.details}
              </p>

              <div className="text-[11px] text-[#666666] pt-1 border-t border-[#E0E0E0] flex items-center justify-between">
                <span>AI document analysis and Q&A remain fully functional below.</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
