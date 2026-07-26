/**
 * civic - Stats Section
 */

import React from 'react';

export const StatsSection: React.FC = () => {
  const stats = [
    { value: '1000+', label: 'Government Schemes Indexed' },
    { value: '6+', label: 'Indian Languages Supported' },
    { value: '100%', label: 'Blockchain-Verified Trust' },
    { value: '13', label: 'AI-Powered Features' },
    { value: '6', label: 'Specialized AI Agents' }
  ];

  return (
    <section className="bg-[#F5F5F5] py-14 md:py-20 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF4D0D]/10 border border-[#FF4D0D]/20 text-[#FF4D0D] text-xs font-extrabold uppercase tracking-wider">
            Built for Scale
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Designed to Scale Nationwide
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 text-center">
          {stats.map((st, i) => (
            <div key={i} className="group bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-5 sm:p-7 border border-[#ECECEC] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] hover:border-[#FF4D0D]/40 transition-all duration-300 space-y-1.5 hover:-translate-y-0.5">
              <span className="text-2xl sm:text-4xl font-black text-[#FF4D0D] block tracking-tight group-hover:scale-105 transition-transform duration-300">
                {st.value}
              </span>
              <span className="text-[11px] sm:text-xs font-extrabold text-[#555555] block leading-snug">
                {st.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
