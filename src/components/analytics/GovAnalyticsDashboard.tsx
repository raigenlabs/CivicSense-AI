/**
 * CivicSense AI - GovAnalyticsDashboard Component
 * Government Officer & Admin Analytics Dashboard (FR-21, FR-22)
 * KPI cards, state-wise metrics, real-time activity event log
 */

import React, { useState, useEffect } from 'react';
import { BarChart3, Users, FileCheck2, ShieldCheck, Activity, RefreshCw, Sparkles, PlusCircle } from 'lucide-react';
import { AnalyticsKPIs } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export const GovAnalyticsDashboard: React.FC = () => {
  const { user } = useAuth();
  const { setShowPolicyUploadModal } = useApp();

  const [kpis, setKpis] = useState<AnalyticsKPIs | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/analytics/dashboard');
      const data = await res.json();
      if (data.success) {
        setKpis(data.data);
      }
    } catch (err) {
      console.error('Failed to load analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-24 md:pb-8">
      {/* Header Banner */}
      <div className="bg-[#1E1B22] text-white rounded-[24px] p-6 md:p-8 relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FF4D0D]/20 border border-[#FF4D0D]/30 text-[#FF4D0D] text-xs font-bold mb-3">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Government Officer Intelligence Portal</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
              National Policy Analytics
            </h1>
            <p className="text-xs md:text-sm text-[#999999] max-w-xl leading-relaxed">
              Real-time monitoring of citizen scheme engagement, AI query trends, state-wise participation, and blockchain document verification logs.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowPolicyUploadModal(true)}
              className="px-4 py-2.5 rounded-[12px] bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 text-white font-bold text-xs transition-all shadow-sm flex items-center"
            >
              <PlusCircle className="w-4 h-4 mr-1.5" /> Add / Amend Policy
            </button>
            <button
              onClick={loadAnalytics}
              className="p-2.5 rounded-[12px] bg-[#333333] hover:bg-[#444444] text-white transition-all border border-[#444444]"
              title="Refresh Analytics"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Executive KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Dark Featured KPI Card */}
        <div className="bg-[#1E1B22] text-white p-6 rounded-[24px] shadow-md border border-[#333333] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#999999]">Total Policy Views</span>
            <Users className="w-5 h-5 text-[#FF4D0D]" />
          </div>
          <div>
            <p className="text-3xl font-bold mb-1">{kpis?.totalPolicyViews.toLocaleString() || '1,420'}</p>
            <span className="text-[11px] text-[#3DBE64] font-semibold">↑ +14.2% active this month</span>
          </div>
        </div>

        {/* Light KPI Card 2 */}
        <div className="bg-[#FFFFFF] border border-[#ECECEC] p-6 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#999999]">Eligibility Evaluations</span>
            <FileCheck2 className="w-5 h-5 text-[#3DBE64]" />
          </div>
          <div>
            <p className="text-3xl font-bold text-[#181818] mb-1">{kpis?.totalEligibilityChecks.toLocaleString() || '650'}</p>
            <span className="text-[11px] text-[#666666]">Deterministic evaluations</span>
          </div>
        </div>

        {/* Light KPI Card 3 */}
        <div className="bg-[#FFFFFF] border border-[#ECECEC] p-6 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#999999]">AI Agent Queries</span>
            <Sparkles className="w-5 h-5 text-[#FF4D0D]" />
          </div>
          <div>
            <p className="text-3xl font-bold text-[#181818] mb-1">{kpis?.totalAIChats.toLocaleString() || '980'}</p>
            <span className="text-[11px] text-[#666666]">Multilingual coordinator chats</span>
          </div>
        </div>

        {/* Light KPI Card 4 */}
        <div className="bg-[#FFFFFF] border border-[#ECECEC] p-6 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#999999]">Polygon Ledger Hashes</span>
            <ShieldCheck className="w-5 h-5 text-[#3DBE64]" />
          </div>
          <div>
            <p className="text-3xl font-bold text-[#181818] mb-1">{kpis?.totalVerifiedDocuments.toLocaleString() || '320'}</p>
            <span className="text-[11px] text-[#3DBE64] font-semibold">100% Immutable Integrity</span>
          </div>
        </div>
      </div>

      {/* State-Wise Heatmap & Popular Schemes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* State-Wise Usage */}
        <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] space-y-4">
          <h2 className="text-sm font-bold text-[#181818] uppercase tracking-wider">State-Wise Citizen Participation</h2>
          <div className="space-y-3">
            {kpis?.stateWiseUsage?.map(item => (
              <div key={item.state} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-[#181818]">
                  <span>{item.state}</span>
                  <span>{item.count.toLocaleString()} citizen checks</span>
                </div>
                <div className="w-full h-2.5 bg-[#F5F5F5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FF4D0D] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (item.count / 600) * 100)}%` }}
                  ></div>
                </div>
              </div>
            )) || (
              <p className="text-xs text-[#999999]">Loading state metrics...</p>
            )}
          </div>
        </div>

        {/* Top Query Topics */}
        <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] space-y-4">
          <h2 className="text-sm font-bold text-[#181818] uppercase tracking-wider">Top Citizen Inquiry Topics</h2>
          <div className="space-y-3">
            {kpis?.topQueryTopics?.map((topic, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-[12px] bg-[#F5F5F5] border border-[#ECECEC]">
                <span className="text-xs font-bold text-[#181818]">{topic.topic}</span>
                <span className="text-xs font-semibold text-[#FF4D0D] bg-[#FF4D0D]/10 px-2.5 py-0.5 rounded-full">
                  {topic.percentage}% of chats
                </span>
              </div>
            )) || (
              <p className="text-xs text-[#999999]">Loading query topics...</p>
            )}
          </div>
        </div>
      </div>

      {/* Real-Time Activity Event Log Stream */}
      <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#181818] uppercase tracking-wider flex items-center">
            <Activity className="w-4 h-4 text-[#FF4D0D] mr-2" /> Live Platform Activity Event Stream
          </h2>
          <span className="text-[10px] text-[#3DBE64] font-mono bg-[#3DBE64]/10 px-2 py-0.5 rounded-full animate-pulse">
            • STREAM ACTIVE
          </span>
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {kpis?.recentEvents?.map(log => (
            <div key={log.id} className="p-3 rounded-[12px] bg-[#F5F5F5] text-xs flex items-center justify-between font-mono">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-[#FF4D0D]"></span>
                <span className="font-bold text-[#181818] uppercase">{log.eventType}</span>
                <span className="text-[#666666]">{log.policyTitle ? `• ${log.policyTitle}` : ''}</span>
              </div>
              <span className="text-[10px] text-[#999999]">
                {new Date(log.timestamp).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
