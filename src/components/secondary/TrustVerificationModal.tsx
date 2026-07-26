/**
 * CivicSense AI - TrustVerificationModal Component
 * Government Trust Layer - Complete Polygon Blockchain SHA-256 Verification Workspace
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Upload, Loader2, Sparkles } from 'lucide-react';
import {
  VerificationResultData,
  DEMO_DATASET,
  ORIGINAL_TEXT,
  FAKE_TEXT,
  evaluateVerification
} from '../trust/demoData';
import { VerificationWorkflow, WhyBlockchain } from '../trust/VerificationWorkflow';
import { TrustScoreCard } from '../trust/TrustScoreCard';
import { HashComparison } from '../trust/HashComparison';
import { BlockchainMetadata } from '../trust/BlockchainMetadata';
import { VerificationReport } from '../trust/VerificationReport';
import { VersionTimeline } from '../trust/VersionTimeline';
import { IntegrityAnalysis } from '../trust/IntegrityAnalysis';
import { TamperDiff } from '../trust/TamperDiff';
import { BlockchainStatus } from '../trust/BlockchainStatus';
import { StatisticsCard } from '../trust/StatisticsCard';

export const TrustVerificationModal: React.FC = () => {
  const [selectedFilename, setSelectedFilename] = useState<string>('');
  const [policyText, setPolicyText] = useState<string>('');
  const [verificationResult, setVerificationResult] = useState<VerificationResultData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>('');

  const loadingSteps = [
    'Computing SHA256...',
    'Comparing with Blockchain...',
    'Checking Smart Contract...',
    'Generating Report...'
  ];

  const runVerificationPipeline = async (filename: string, text: string) => {
    setLoading(true);

    for (let i = 0; i < loadingSteps.length; i++) {
      setLoadingStep(loadingSteps[i]);
      await new Promise(r => setTimeout(r, 300));
    }

    // Evaluate against Demo Verification Dataset or production logic fallback
    const result = evaluateVerification(filename, text);
    setVerificationResult(result);
    setLoading(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fname = file.name;
    setSelectedFilename(fname);

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = (event.target?.result as string) || '';
      // If it's fakescheme.pdf, force fake text, else if original.pdf, force original text
      if (fname.toLowerCase().includes('fakescheme')) {
        setPolicyText(FAKE_TEXT);
        runVerificationPipeline(fname, FAKE_TEXT);
      } else if (fname.toLowerCase().includes('original')) {
        setPolicyText(ORIGINAL_TEXT);
        runVerificationPipeline(fname, ORIGINAL_TEXT);
      } else {
        setPolicyText(content.substring(0, 500) || `Custom document text extracted from ${fname}...`);
        runVerificationPipeline(fname, content);
      }
    };

    if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
      reader.readAsText(file);
    } else {
      reader.readAsText(file);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-24 md:pb-8">
      {/* HEADER */}
      <div className="bg-[#1E1B22] text-white rounded-[24px] p-6 md:p-8 relative overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#3DBE64]/20 border border-[#3DBE64]/30 text-[#3DBE64] text-xs font-bold mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Polygon Smart Contract Public Ledger</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-3 text-white">
          Government Trust Layer
        </h1>
        <p className="text-xs md:text-sm text-[#A0A0A0] max-w-2xl leading-relaxed">
          Every official government policy is converted into a SHA-256 cryptographic fingerprint and permanently anchored on the Polygon Blockchain. Any modification—even a single character—creates a completely different hash and is instantly detected.
        </p>
      </div>

      {/* SECTION 12 • Statistics Cards */}
      <StatisticsCard />

      {/* SECTION 1 • Verification Workflow */}
      <VerificationWorkflow />

      {/* SECTION 3 • Official Policy File Upload */}
      <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4">
        <div className="border-b border-[#F0F0F0] pb-3">
          <span className="text-[10px] uppercase font-bold text-[#999999] tracking-widest">
            SECTION 3 • Official Policy Workspace
          </span>
          <h2 className="text-sm font-bold text-[#181818] uppercase tracking-wider">
            Document File Verification
          </h2>
        </div>

        {/* File Dropzone */}
        <div className="bg-[#FAF9F6] border-2 border-dashed border-[#D6D6D6] hover:border-[#FF4D0D] rounded-[20px] p-8 flex flex-col items-center justify-center text-center space-y-3 transition-all relative group cursor-pointer">
          <input
            type="file"
            accept=".pdf,.txt,.doc,.docx"
            onChange={handleFileUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div className="w-12 h-12 rounded-full bg-[#FF4D0D]/10 text-[#FF4D0D] flex items-center justify-center">
            <Upload className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#181818]">Upload Policy PDF or Document</p>
            <p className="text-xs text-[#777777]">Drag & drop policy document, PDF, or click to browse</p>
          </div>
          {selectedFilename ? (
            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs font-mono font-bold text-[#FF4D0D] bg-[#FF4D0D]/10 px-3 py-1 rounded-full border border-[#FF4D0D]/20 break-all max-w-xs truncate">
                📄 {selectedFilename}
              </span>
            </div>
          ) : (
            <span className="text-[11px] text-[#999999] font-medium">Supports .pdf, .doc, .docx, .txt files</span>
          )}
        </div>

        {/* SECTION 4 • Verification Button */}
        <button
          onClick={() => {
            if (selectedFilename) {
              runVerificationPipeline(selectedFilename, policyText);
            }
          }}
          disabled={loading || !selectedFilename}
          className="w-full py-3.5 rounded-[14px] bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-extrabold text-sm transition-all shadow-md flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>{loadingStep || 'Computing SHA256...'}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-white" />
              <span>{selectedFilename ? 'Compute SHA-256 & Verify on Polygon Ledger' : 'Upload a PDF Document to Verify'}</span>
            </>
          )}
        </button>
      </div>

      {/* VERIFICATION OUTPUT SECTION */}
      {verificationResult && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {/* SECTION 2 • Trust Score Card */}
          <TrustScoreCard
            status={verificationResult.status}
            trustScore={verificationResult.trustScore}
          />

          {/* SECTION 10 • Tamper Difference (Visible for fakescheme.pdf / tampered) */}
          {verificationResult.status === 'TAMPERED' && (
            <TamperDiff diff={verificationResult.tamperDiff} />
          )}

          {/* SECTION 5 • Hash Comparison */}
          <HashComparison
            computedHash={verificationResult.computedHash}
            storedHash={verificationResult.storedHash}
            status={verificationResult.status}
          />

          {/* SECTION 6 • Blockchain Explorer Panel */}
          <BlockchainMetadata data={verificationResult} />

          {/* SECTION 7 • Verification Report */}
          <VerificationReport data={verificationResult} />

          {/* SECTION 8 • Version Timeline */}
          <VersionTimeline
            status={verificationResult.status}
            detectedVersion={verificationResult.version}
          />

          {/* SECTION 9 • Integrity Analysis Checklist */}
          <IntegrityAnalysis status={verificationResult.status} />

          {/* SECTION 11 • Live Blockchain Status */}
          <BlockchainStatus />

          {/* SECTION 13 • Why Blockchain */}
          <WhyBlockchain />
        </motion.div>
      )}
    </div>
  );
};
