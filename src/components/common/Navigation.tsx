/**
 * civic - Navigation Component
 * Mobile bottom nav (Feed / Chatbot / Tools / Profile) + Desktop Floating Nav Pill
 */

import React, { useState } from 'react';
import {
  Rss,
  Bot,
  User,
  CheckCircle2,
  Sliders,
  Scale,
  ShieldCheck,
  BarChart3,
  PlusCircle,
  Grid,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export const Navigation: React.FC = () => {
  const { activeTab, setActiveTab, setActivePolicyId, setShowPolicyUploadModal } = useApp();
  const { user } = useAuth();
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);

  const isOfficerOrAdmin = user?.role === 'OFFICER' || user?.role === 'ADMIN';

  const isToolActive = ['eligibility', 'scenario', 'compare', 'trust', 'analytics'].includes(activeTab);

  return (
    <>
      {/* Desktop Floating Navigation Pill Bar */}
      <aside className="hidden md:flex flex-col space-y-2 sticky top-20 h-fit bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-2.5 shadow-[0_15px_40px_rgba(0,0,0,0.08)] w-60 z-20">
        <div className="px-3 py-1.5 border-b border-[#ECECEC]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#999999]">Primary Destinations</p>
        </div>

        <button
          onClick={() => setActiveTab('trust')}
          className={`w-full text-left px-3.5 py-2.5 rounded-[12px] flex items-center space-x-3 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'trust'
              ? 'bg-[#FF4D0D] text-white shadow-sm'
              : 'text-[#181818] hover:bg-[#F5F5F5]'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-[#3DBE64]" />
          <span>Blockchain Verification System</span>
        </button>

        <button
          onClick={() => setActiveTab('feed')}
          className={`w-full text-left px-3.5 py-2.5 rounded-[12px] flex items-center space-x-3 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'feed'
              ? 'bg-[#FF4D0D] text-white shadow-sm'
              : 'text-[#181818] hover:bg-[#F5F5F5]'
          }`}
        >
          <Rss className="w-4 h-4" />
          <span>Feed</span>
        </button>

        <button
          onClick={() => {
            setActivePolicyId(null);
            setActiveTab('chatbot');
          }}
          className={`w-full text-left px-3.5 py-2.5 rounded-[12px] flex items-center space-x-3 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'chatbot'
              ? 'bg-[#FF4D0D] text-white shadow-sm'
              : 'text-[#181818] hover:bg-[#F5F5F5]'
          }`}
        >
          <Bot className="w-4 h-4" />
          <span>AI Chatbot</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`w-full text-left px-3.5 py-2.5 rounded-[12px] flex items-center space-x-3 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'profile'
              ? 'bg-[#FF4D0D] text-white shadow-sm'
              : 'text-[#181818] hover:bg-[#F5F5F5]'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Profile &amp; Saved</span>
        </button>

        <div className="px-3 pt-3 pb-1 border-t border-[#ECECEC]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#999999]">Citizen Tools</p>
        </div>

        <button
          onClick={() => setActiveTab('eligibility')}
          className={`w-full text-left px-3.5 py-2 rounded-[12px] flex items-center space-x-3 text-xs font-medium transition-all cursor-pointer ${
            activeTab === 'eligibility'
              ? 'bg-[#1E1B22] text-white font-semibold'
              : 'text-[#666666] hover:text-[#181818] hover:bg-[#F5F5F5]'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-[#3DBE64]" />
          <span>Eligibility Engine</span>
        </button>

        <button
          onClick={() => setActiveTab('scenario')}
          className={`w-full text-left px-3.5 py-2 rounded-[12px] flex items-center space-x-3 text-xs font-medium transition-all cursor-pointer ${
            activeTab === 'scenario'
              ? 'bg-[#1E1B22] text-white font-semibold'
              : 'text-[#666666] hover:text-[#181818] hover:bg-[#F5F5F5]'
          }`}
        >
          <Sliders className="w-3.5 h-3.5 text-[#FF4D0D]" />
          <span>Scenario Simulator</span>
        </button>

        <button
          onClick={() => setActiveTab('compare')}
          className={`w-full text-left px-3.5 py-2 rounded-[12px] flex items-center space-x-3 text-xs font-medium transition-all cursor-pointer ${
            activeTab === 'compare'
              ? 'bg-[#1E1B22] text-white font-semibold'
              : 'text-[#666666] hover:text-[#181818] hover:bg-[#F5F5F5]'
          }`}
        >
          <Scale className="w-3.5 h-3.5 text-[#999999]" />
          <span>Policy Comparison</span>
        </button>

        {isOfficerOrAdmin && (
          <>
            <div className="px-3 pt-3 pb-1 border-t border-[#ECECEC]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF4D0D]">Officer Workspace</p>
            </div>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full text-left px-3.5 py-2 rounded-[12px] flex items-center space-x-3 text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-[#FF4D0D] text-white font-semibold'
                  : 'text-[#181818] hover:bg-[#F5F5F5]'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Gov Analytics</span>
            </button>

            <button
              onClick={() => setShowPolicyUploadModal(true)}
              className="w-full text-left px-3.5 py-2 rounded-[12px] flex items-center space-x-3 text-xs font-semibold bg-[#1E1B22] text-white hover:bg-[#333333] transition-all cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#FF4D0D]" />
              <span>Upload / Edit Scheme</span>
            </button>
          </>
        )}
      </aside>

      {/* Mobile Bottom Navigation Bar with Tools Sheet */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#FFFFFF] border-t border-[#ECECEC] py-1.5 px-3 flex items-center justify-around z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => { setActiveTab('feed'); setMobileToolsOpen(false); }}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-[12px] transition-colors cursor-pointer ${
            activeTab === 'feed' ? 'text-[#FF4D0D] font-bold' : 'text-[#666666]'
          }`}
        >
          <Rss className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Feed</span>
        </button>

        <button
          onClick={() => {
            setActivePolicyId(null);
            setActiveTab('chatbot');
            setMobileToolsOpen(false);
          }}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-[12px] transition-colors cursor-pointer ${
            activeTab === 'chatbot' ? 'text-[#FF4D0D] font-bold' : 'text-[#666666]'
          }`}
        >
          <Bot className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Chatbot</span>
        </button>

        <button
          onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-[12px] transition-colors cursor-pointer relative ${
            isToolActive || mobileToolsOpen ? 'text-[#FF4D0D] font-bold' : 'text-[#666666]'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Tools</span>
          {isToolActive && (
            <span className="absolute top-1 right-2 w-1.5 h-1.5 rounded-full bg-[#FF4D0D]" />
          )}
        </button>

        <button
          onClick={() => { setActiveTab('profile'); setMobileToolsOpen(false); }}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-[12px] transition-colors cursor-pointer ${
            activeTab === 'profile' ? 'text-[#FF4D0D] font-bold' : 'text-[#666666]'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Profile</span>
        </button>
      </nav>

      {/* Mobile Tools Drawer Sheet */}
      {mobileToolsOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end animate-in fade-in">
          <div
            className="bg-[#FFFFFF] rounded-t-[24px] p-5 border-t border-[#ECECEC] space-y-4 max-h-[80vh] overflow-y-auto animate-in slide-in-from-bottom duration-200"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#ECECEC]">
              <div>
                <h3 className="font-extrabold text-sm text-[#181818]">All Citizen Tools</h3>
                <p className="text-[11px] text-[#666666]">Select a tool or workspace view</p>
              </div>
              <button
                onClick={() => setMobileToolsOpen(false)}
                className="p-1.5 rounded-full bg-[#F5F5F5] text-[#181818]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                onClick={() => { setActiveTab('eligibility'); setMobileToolsOpen(false); }}
                className={`p-3 rounded-[16px] border text-left flex flex-col justify-between space-y-2 cursor-pointer ${
                  activeTab === 'eligibility' ? 'bg-[#FF4D0D]/10 border-[#FF4D0D] text-[#FF4D0D]' : 'bg-[#F5F5F5] border-[#ECECEC] text-[#181818]'
                }`}
              >
                <CheckCircle2 className="w-5 h-5 text-[#3DBE64]" />
                <div>
                  <span className="font-bold text-xs block">Eligibility Engine</span>
                  <span className="text-[10px] text-[#666666] leading-tight block">Deterministic match</span>
                </div>
              </button>

              <button
                onClick={() => { setActiveTab('scenario'); setMobileToolsOpen(false); }}
                className={`p-3 rounded-[16px] border text-left flex flex-col justify-between space-y-2 cursor-pointer ${
                  activeTab === 'scenario' ? 'bg-[#FF4D0D]/10 border-[#FF4D0D] text-[#FF4D0D]' : 'bg-[#F5F5F5] border-[#ECECEC] text-[#181818]'
                }`}
              >
                <Sliders className="w-5 h-5 text-[#FF4D0D]" />
                <div>
                  <span className="font-bold text-xs block">Scenario Simulator</span>
                  <span className="text-[10px] text-[#666666] leading-tight block">Simulate life changes</span>
                </div>
              </button>

              <button
                onClick={() => { setActiveTab('compare'); setMobileToolsOpen(false); }}
                className={`p-3 rounded-[16px] border text-left flex flex-col justify-between space-y-2 cursor-pointer ${
                  activeTab === 'compare' ? 'bg-[#FF4D0D]/10 border-[#FF4D0D] text-[#FF4D0D]' : 'bg-[#F5F5F5] border-[#ECECEC] text-[#181818]'
                }`}
              >
                <Scale className="w-5 h-5 text-[#888888]" />
                <div>
                  <span className="font-bold text-xs block">Policy Comparison</span>
                  <span className="text-[10px] text-[#666666] leading-tight block">Side-by-side view</span>
                </div>
              </button>

              <button
                onClick={() => { setActiveTab('trust'); setMobileToolsOpen(false); }}
                className={`p-3 rounded-[16px] border text-left flex flex-col justify-between space-y-2 cursor-pointer ${
                  activeTab === 'trust' ? 'bg-[#FF4D0D]/10 border-[#FF4D0D] text-[#FF4D0D]' : 'bg-[#F5F5F5] border-[#ECECEC] text-[#181818]'
                }`}
              >
                <ShieldCheck className="w-5 h-5 text-[#3DBE64]" />
                <div>
                  <span className="font-bold text-xs block">Blockchain Verification System</span>
                  <span className="text-[10px] text-[#666666] leading-tight block">Verify PDF hashes</span>
                </div>
              </button>
            </div>

            {isOfficerOrAdmin && (
              <div className="pt-2 border-t border-[#ECECEC] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#FF4D0D]">Officer Actions</span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => { setActiveTab('analytics'); setMobileToolsOpen(false); }}
                    className="p-3 rounded-[16px] bg-[#1E1B22] text-white text-left flex flex-col space-y-1.5 cursor-pointer"
                  >
                    <BarChart3 className="w-4 h-4 text-[#FF4D0D]" />
                    <span className="font-bold text-xs">Gov Analytics</span>
                  </button>
                  <button
                    onClick={() => { setShowPolicyUploadModal(true); setMobileToolsOpen(false); }}
                    className="p-3 rounded-[16px] bg-[#FF4D0D] text-white text-left flex flex-col space-y-1.5 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4 text-white" />
                    <span className="font-bold text-xs">Upload Scheme</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
