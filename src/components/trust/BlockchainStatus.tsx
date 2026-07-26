/**
 * CivicSense AI - BlockchainStatus Component
 * SECTION 11: Live Blockchain Status
 * Displays connected network state, smart contract status, latest block height with live animated pulse.
 */

import React, { useState, useEffect } from 'react';
import { Activity, Wifi, ShieldCheck, Cpu } from 'lucide-react';

export const BlockchainStatus: React.FC = () => {
  const [blockHeight, setBlockHeight] = useState(19842921);

  // Simulate real-time block progression every 12 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBlockHeight(prev => prev + 1);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const items = [
    { label: 'Polygon Network', value: 'Connected', icon: Wifi, statusColor: 'text-emerald-500 bg-emerald-500' },
    { label: 'Smart Contract', value: 'Active (0x4b98...91AF)', icon: ShieldCheck, statusColor: 'text-emerald-500 bg-emerald-500' },
    { label: 'Latest Block', value: `#${blockHeight.toLocaleString()}`, icon: Cpu, statusColor: 'text-[#FF4D0D] bg-[#FF4D0D]' },
    { label: 'Ledger Health', value: 'Healthy (100% Uptime)', icon: Activity, statusColor: 'text-emerald-500 bg-emerald-500' }
  ];

  return (
    <div className="bg-[#1E1B22] text-white border border-[#332E3C] rounded-[24px] p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.15)] space-y-4">
      <div className="flex items-center justify-between border-b border-[#332E3C] pb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#999999] flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#FF4D0D]" />
          SECTION 11 • Polygon Node & Smart Contract Live Status
        </h3>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Polygon Mainnet Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {items.map(item => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-[#2A2630] border border-[#3D3845] rounded-[16px] p-3.5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#A0A0A0] uppercase font-bold">{item.label}</span>
                <span className={`w-2 h-2 rounded-full ${item.statusColor}`} />
              </div>
              <p className="text-xs font-bold text-white font-mono flex items-center gap-1.5 pt-0.5">
                <Icon className="w-3.5 h-3.5 text-[#FF4D0D]" />
                {item.value}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
