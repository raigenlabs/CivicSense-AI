/**
 * civic - For Government Section
 */

import React from 'react';
import { Upload, Bot, RefreshCw, BarChart3, Target, ArrowRight } from 'lucide-react';

interface ForGovProps {
  onLoginClick?: () => void;
}

export const ForGovernmentSection: React.FC<ForGovProps> = ({ onLoginClick }) => {
  const govFeatures = [
    { icon: Upload, title: '📤 Simple Upload Flow', desc: 'Drag-and-drop policy PDFs for immediate AI indexing and rule parsing' },
    { icon: Bot, title: '🤖 Automatic AI Structuring', desc: 'Auto-extracts income limits, required documents, and deadline dates' },
    { icon: RefreshCw, title: '🔁 Cryptographic Versioning', desc: 'Maintains full audit trails on Polygon for every circular update' },
    { icon: BarChart3, title: '📊 Analytics Dashboard', desc: 'Real-time NITI-grade insights on citizen engagement and query density' },
    { icon: Target, title: '🎯 Automatic Citizen Targeting', desc: 'Reaches eligible citizens proactively without manual push campaigns' }
  ];

  return (
    <section id="for-government" className="bg-[#FFFFFF] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#181818] text-white text-xs font-extrabold uppercase tracking-wider">
            Government Portal Integration
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Built for Government Departments
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium leading-relaxed max-w-2xl mx-auto">
            A single PDF upload reaches every eligible citizen — automatically. Government departments upload a policy once. civic handles document processing, classification, blockchain verification, multilingual translation, and citizen notification — automatically.
          </p>
        </div>

        {/* 5 Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {govFeatures.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={idx} className="group bg-[#F5F5F5] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 border border-[#ECECEC] space-y-3 hover:border-[#181818] transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5">
                <div className="w-10 h-10 rounded-[14px] bg-[#181818] text-white flex items-center justify-center font-bold shadow-xs group-hover:bg-[#FF4D0D] transition-colors duration-300">
                  <IconComp className="w-5 h-5 text-[#FF4D0D] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-extrabold text-sm sm:text-base text-[#181818] tracking-tight">{item.title}</h3>
                <p className="text-xs text-[#666666] leading-relaxed font-normal">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Nodal Officer CTA */}
        <div className="bg-[#1E1B22] text-white rounded-[22px] sm:rounded-[26px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg border border-[#333333] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF4D0D] via-[#FF7A00] to-[#3DBE64]" />
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-xs font-black text-[#FF4D0D] uppercase tracking-wider">Government Officials &amp; Nodal Officers</span>
            <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight">Are you a government official or policy director?</h3>
            <p className="text-xs text-[#CCCCCC] font-medium">Log in with your official portal credentials to upload and manage departmental schemes.</p>
          </div>
          <button
            onClick={onLoginClick}
            className="w-full sm:w-auto px-6 py-3.5 rounded-[12px] bg-[#FF4D0D] hover:bg-[#E03E00] text-white font-extrabold text-xs sm:text-sm shrink-0 flex items-center justify-center space-x-2 cursor-pointer shadow-md transition-all active:scale-95"
          >
            <span>Nodal Officer Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
