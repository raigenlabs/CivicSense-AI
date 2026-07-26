/**
 * CivicSense AI - StatisticsCard Component
 * SECTION 12: Statistics
 * Displays animated counters for Verified Documents, Official Policies, Departments, and Latest Block.
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FileCheck, Shield, Building2, Cpu, BarChart3 } from 'lucide-react';

export const StatisticsCard: React.FC = () => {
  const [counts, setCounts] = useState({
    verifiedDocs: 0,
    officialPolicies: 0,
    departments: 0,
    blockNumber: 19842000
  });

  useEffect(() => {
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        verifiedDocs: Math.floor(progress * 12541),
        officialPolicies: Math.floor(progress * 742),
        departments: Math.floor(progress * 28),
        blockNumber: Math.floor(19842000 + progress * 921)
      });

      if (currentStep >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: 'Verified Documents', count: counts.verifiedDocs.toLocaleString(), icon: FileCheck, color: 'text-[#FF4D0D] bg-[#FF4D0D]/10' },
    { label: 'Official Policies', count: counts.officialPolicies.toLocaleString(), icon: Shield, color: 'text-[#3DBE64] bg-[#3DBE64]/10' },
    { label: 'Government Departments', count: counts.departments.toLocaleString(), icon: Building2, color: 'text-blue-600 bg-blue-500/10' },
    { label: 'Latest Ledger Block', count: `#${counts.blockNumber.toLocaleString()}`, icon: Cpu, color: 'text-purple-600 bg-purple-500/10' }
  ];

  return (
    <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4">
      <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#999999] flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-[#FF4D0D]" />
          SECTION 12 • Polygon Ledger Trust Network Statistics
        </h3>
        <span className="text-[10px] font-mono bg-[#F5F5F5] px-2.5 py-1 rounded-full text-[#666666] font-semibold">
          Real-time Metrics
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {stats.map(s => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              whileHover={{ y: -2 }}
              className="bg-[#FAFAFA] border border-[#EEEEEE] rounded-[20px] p-4 flex flex-col justify-between space-y-2 hover:border-[#FF4D0D]/30 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-[#888888]">{s.label}</span>
                <div className={`w-8 h-8 rounded-[12px] flex items-center justify-center ${s.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <p className="text-2xl md:text-3xl font-black font-mono text-[#181818] tracking-tight">
                {s.count}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
