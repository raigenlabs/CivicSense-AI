/**
 * civic - Security & Privacy Section
 */

import React from 'react';

export const SecurityPrivacySection: React.FC = () => {
  const badges = [
    { title: '🚫 Zero Aadhaar Storage', desc: 'We never ask for or store sensitive UIDAI Aadhaar numbers or personal identifiers.' },
    { title: '🔐 Stateless JWT Sessions', desc: 'Secure session tokens with explicit automatic expiration and instant revocation.' },
    { title: '🛡️ Role-Based Privileges', desc: 'Strict multi-tenant separation between Citizen, Nodal Officer, and Admin access levels.' },
    { title: '🔒 Bank-Grade Encryption', desc: 'AES-256 encryption at rest and TLS 1.3 transit encryption across all API endpoints.' },
    { title: '⛓️ Polygon Blockchain Audit', desc: 'SHA-256 policy fingerprints permanently anchored on Polygon for tamper evidence.' }
  ];

  return (
    <section className="bg-[#F5F5F5] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#3DBE64]/10 border border-[#3DBE64]/20 text-[#3DBE64] text-xs font-extrabold uppercase tracking-wider">
            Zero Identity Risk
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Privacy First. Always.
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium leading-relaxed max-w-2xl mx-auto">
            civic is built on a simple principle: collect only what's needed, protect everything you share.
          </p>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {badges.map((b, i) => (
            <div key={i} className="group bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#ECECEC] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] space-y-2 hover:border-[#3DBE64]/40 transition-all duration-300 hover:-translate-y-0.5">
              <h3 className="font-extrabold text-sm sm:text-base text-[#181818] tracking-tight">{b.title}</h3>
              <p className="text-xs text-[#666666] leading-relaxed font-normal">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
