/**
 * CivicSense AI - VerificationWorkflow & WhyBlockchain Components
 * SECTION 1: Verification Workflow
 * SECTION 13: Why Blockchain?
 */

import React from 'react';
import { motion } from 'motion/react';
import { Upload, Lock, Cpu, FileCheck2, ShieldCheck, ArrowRight, Database, Users, CheckCircle2 } from 'lucide-react';

export const VerificationWorkflow: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: 'Upload Policy PDF',
      subtitle: 'Upload original or received document',
      icon: Upload,
      color: 'bg-[#FF4D0D]/10 text-[#FF4D0D] border-[#FF4D0D]/30'
    },
    {
      id: 2,
      title: 'Generate SHA-256',
      subtitle: '256-bit cryptographic hash calculation',
      icon: Lock,
      color: 'bg-purple-500/10 text-purple-600 border-purple-500/30'
    },
    {
      id: 3,
      title: 'Polygon Smart Contract',
      subtitle: 'Query decentralized public ledger',
      icon: Cpu,
      color: 'bg-blue-500/10 text-blue-600 border-blue-500/30'
    },
    {
      id: 4,
      title: 'Hash Comparison',
      subtitle: 'Match computed vs anchored hash',
      icon: FileCheck2,
      color: 'bg-amber-500/10 text-amber-600 border-amber-500/30'
    },
    {
      id: 5,
      title: 'Verification Report',
      subtitle: 'Instant tamper & version verdict',
      icon: ShieldCheck,
      color: 'bg-[#3DBE64]/10 text-[#3DBE64] border-[#3DBE64]/30'
    }
  ];

  return (
    <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#999999] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#FF4D0D]" />
          SECTION 1 • Cryptographic Verification Workflow
        </h3>
        <span className="text-[10px] font-mono bg-[#F5F5F5] px-2.5 py-1 rounded-full text-[#666666] font-semibold">
          Automated Pipeline
        </span>
      </div>

      {/* Horizontal Workflow with Animated Arrows */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="relative flex flex-col justify-between p-4 rounded-[18px] bg-[#FAFAFA] border border-[#EEEEEE] hover:border-[#FF4D0D]/40 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 rounded-[12px] flex items-center justify-center border ${step.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#999999] bg-[#EFEFEF] px-2 py-0.5 rounded-full">
                    0{step.id}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-[#181818] mb-1 group-hover:text-[#FF4D0D] transition-colors">
                  {step.title}
                </h4>
                <p className="text-[11px] text-[#777777] leading-tight">
                  {step.subtitle}
                </p>
              </div>

              {/* Animated Arrow Connector for Desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#FFFFFF] border border-[#E0E0E0] items-center justify-center text-[#999999] shadow-sm">
                  <motion.div
                    animate={{ x: [0, 2, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                  >
                    <ArrowRight className="w-3 h-3 text-[#FF4D0D]" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export const WhyBlockchain: React.FC = () => {
  const pillars = [
    {
      title: 'SHA-256 Fingerprint',
      desc: 'Generates a unique 64-character hash for every official policy.',
      icon: Lock,
      badge: 'Cryptographic Integrity'
    },
    {
      title: 'Polygon Smart Contract',
      desc: 'Stores hashes permanently on a decentralized Proof-of-Stake chain.',
      icon: Cpu,
      badge: 'Polygon Mainnet'
    },
    {
      title: 'Immutable Ledger',
      desc: 'Zero possibility of unauthorized edits or government record tampering.',
      icon: Database,
      badge: 'Zero Trust Needed'
    },
    {
      title: 'Citizen Verification',
      desc: 'Empowers any citizen to verify policy document authenticity instantly.',
      icon: Users,
      badge: 'Public Transparency'
    }
  ];

  return (
    <div className="bg-[#1E1B22] text-white rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.12)] space-y-5">
      <div className="flex items-center justify-between border-b border-[#333333] pb-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#FF4D0D] tracking-widest">
            SECTION 13 • Architecture Blueprint
          </span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2 mt-0.5">
            <ShieldCheck className="w-5 h-5 text-[#3DBE64]" />
            Why Blockchain for Government Policy Trust?
          </h3>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3DBE64]/10 border border-[#3DBE64]/30 text-[#3DBE64] text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Decentralized Trust Protocol</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {pillars.map((p, idx) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="bg-[#2A2630] border border-[#3D3845] rounded-[18px] p-4 relative flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#FF4D0D]/20 text-[#FF4D0D] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] uppercase font-mono font-bold text-[#FF4D0D] bg-[#FF4D0D]/10 px-2 py-0.5 rounded-full border border-[#FF4D0D]/20">
                    Step 0{idx + 1}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white mb-1">{p.title}</h4>
                <p className="text-[11px] text-[#A0A0A0] leading-relaxed">{p.desc}</p>
              </div>
              <div className="pt-2 border-t border-[#3A3543]">
                <span className="text-[10px] font-mono text-[#888888]">{p.badge}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
