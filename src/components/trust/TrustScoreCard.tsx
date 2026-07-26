/**
 * CivicSense AI - TrustScoreCard Component
 * SECTION 2: Trust Score Card
 * Large card displaying 100% (Green), 12% (Red), or 0% (Gray) with progress bar and badges.
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ShieldAlert, ShieldX, CheckCircle2, AlertTriangle, HelpCircle, Lock } from 'lucide-react';
import { DemoVerificationStatus } from './demoData';

interface TrustScoreCardProps {
  status: DemoVerificationStatus;
  trustScore: number;
}

export const TrustScoreCard: React.FC<TrustScoreCardProps> = ({ status, trustScore }) => {
  const getTheme = () => {
    switch (status) {
      case 'VERIFIED':
        return {
          bg: 'bg-emerald-950/80 border-emerald-500/40 text-emerald-100',
          accent: 'text-emerald-400',
          barColor: 'bg-emerald-500',
          badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          title: 'Verified Official Document',
          subtitle: 'Cryptographic match confirmed on Polygon Blockchain Ledger',
          icon: ShieldCheck,
          tags: ['Verified Official Document', 'Latest Version (V3)', 'Immutable', 'Blockchain Secured']
        };
      case 'TAMPERED':
        return {
          bg: 'bg-rose-950/80 border-rose-500/40 text-rose-100',
          accent: 'text-rose-400',
          barColor: 'bg-rose-500',
          badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
          title: 'Tampered Document Detected',
          subtitle: 'SHA-256 hash mismatch! Monetary values or terms modified.',
          icon: ShieldAlert,
          tags: ['Tampered Document', 'Hash Mismatch', 'Modified Content', 'Critical Risk']
        };
      case 'UNREGISTERED':
      default:
        return {
          bg: 'bg-stone-900/80 border-stone-700 text-stone-200',
          accent: 'text-stone-400',
          barColor: 'bg-stone-500',
          badgeBg: 'bg-stone-700/50 text-stone-300 border-stone-600',
          title: 'Unregistered Document',
          subtitle: 'No matching policy fingerprint found in official Polygon ledger.',
          icon: ShieldX,
          tags: ['Unknown Document', 'Not Registered', 'No Ledger Record', 'Unverified Source']
        };
    }
  };

  const theme = getTheme();
  const Icon = theme.icon;

  return (
    <div className={`rounded-[24px] p-6 md:p-8 border ${theme.bg} shadow-lg relative overflow-hidden space-y-6 transition-all duration-300`}>
      {/* Background Subtle Glow */}
      <div className={`absolute -right-10 -bottom-10 w-48 h-48 rounded-full blur-3xl opacity-20 ${theme.barColor}`} />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#999999]">
              SECTION 2 • Trust Score Analysis
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${theme.badgeBg}`}>
              {status}
            </span>
          </div>
          <h2 className={`text-2xl md:text-3xl font-extrabold flex items-center gap-3 ${theme.accent}`}>
            <Icon className="w-8 h-8" />
            {theme.title}
          </h2>
          <p className="text-xs md:text-sm opacity-80 max-w-lg leading-relaxed">
            {theme.subtitle}
          </p>
        </div>

        {/* Big Score Display */}
        <div className="flex flex-col items-center justify-center p-4 rounded-[20px] bg-black/40 border border-white/10 min-w-[140px]">
          <span className="text-[10px] uppercase font-bold text-white/60 tracking-wider">
            Trust Score
          </span>
          <motion.span
            key={trustScore}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`text-4xl md:text-5xl font-black font-mono tracking-tight ${theme.accent}`}
          >
            {trustScore}%
          </motion.span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2 relative z-10">
        <div className="flex justify-between text-xs font-semibold font-mono opacity-80">
          <span>0%</span>
          <span>Cryptographic Confidence</span>
          <span>100%</span>
        </div>
        <div className="w-full h-3.5 bg-black/50 rounded-full p-0.5 border border-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${trustScore}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`h-full rounded-full ${theme.barColor} transition-all duration-500`}
          />
        </div>
      </div>

      {/* Badges / Tags */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10 relative z-10">
        {theme.tags.map(tag => (
          <span
            key={tag}
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${theme.badgeBg} flex items-center gap-1.5`}
          >
            {status === 'VERIFIED' && <CheckCircle2 className="w-3.5 h-3.5" />}
            {status === 'TAMPERED' && <AlertTriangle className="w-3.5 h-3.5" />}
            {status === 'UNREGISTERED' && <HelpCircle className="w-3.5 h-3.5" />}
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};
