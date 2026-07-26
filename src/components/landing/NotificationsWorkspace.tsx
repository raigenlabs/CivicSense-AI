/**
 * civic - Notifications & Workspace Section
 */

import React from 'react';
import { Bell, Bookmark } from 'lucide-react';

export const NotificationsWorkspaceSection: React.FC = () => {
  return (
    <section className="bg-[#F5F5F5] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF4D0D]/10 border border-[#FF4D0D]/20 text-[#FF4D0D] text-xs font-extrabold uppercase tracking-wider">
            Proactive Workspace
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Never Miss a Scheme Again
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium leading-relaxed max-w-2xl mx-auto">
            civic doesn't wait for you to check back. It watches government releases for you — and notifies you the moment something relevant changes.
          </p>
        </div>

        {/* Two Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Notifications Column */}
          <div className="bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-6 sm:p-8 border border-[#ECECEC] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-5">
            <div className="flex items-center space-x-3 pb-4 border-b border-[#ECECEC]">
              <div className="w-10 h-10 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-bold shadow-xs">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-[#181818] tracking-tight">Autonomous Notifications</h3>
                <p className="text-xs text-[#666666] font-medium">Real-time alerts customized to your profile</p>
              </div>
            </div>

            <ul className="space-y-3 text-xs text-[#181818] font-medium">
              <li className="flex items-start space-x-3 bg-[#F5F5F5] p-3 sm:p-3.5 rounded-[16px] border border-[#ECECEC]">
                <span className="text-base">🌱</span>
                <div>
                  <strong className="block text-[#181818] font-extrabold text-xs">New Scheme Alerts</strong>
                  <span className="text-[#666666] text-[11px]">Sent only to citizens who actually qualify based on profile criteria</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 bg-[#F5F5F5] p-3 sm:p-3.5 rounded-[16px] border border-[#ECECEC]">
                <span className="text-base">⏰</span>
                <div>
                  <strong className="block text-[#181818] font-extrabold text-xs">Deadline Reminders</strong>
                  <span className="text-[#666666] text-[11px]">Automated reminders 7, 3, and 1 days before scheme closing dates</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 bg-[#F5F5F5] p-3 sm:p-3.5 rounded-[16px] border border-[#ECECEC]">
                <span className="text-base">📢</span>
                <div>
                  <strong className="block text-[#181818] font-extrabold text-xs">Policy Amendment Alerts</strong>
                  <span className="text-[#666666] text-[11px]">Notifies you immediately when eligibility rules or financial benefits change</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 bg-[#F5F5F5] p-3 sm:p-3.5 rounded-[16px] border border-[#ECECEC]">
                <span className="text-base">🎉</span>
                <div>
                  <strong className="block text-[#181818] font-extrabold text-xs">Newly Eligible Alerts</strong>
                  <span className="text-[#666666] text-[11px]">Triggered when profile changes unlock new government benefits</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Citizen Workspace Column */}
          <div className="bg-[#FFFFFF] rounded-[22px] sm:rounded-[26px] p-6 sm:p-8 border border-[#ECECEC] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 pb-4 border-b border-[#ECECEC]">
                <div className="w-10 h-10 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-bold shadow-xs">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-[#181818] tracking-tight">Citizen Workspace</h3>
                  <p className="text-xs text-[#666666] font-medium">Your personal scheme tracking hub</p>
                </div>
              </div>

              <ul className="space-y-2 text-xs font-bold text-[#181818]">
                <li className="flex items-center space-x-2.5 p-2.5 rounded-[12px] bg-[#F5F5F5]">
                  <span className="text-base">❤️</span> <span>Saved Policies &amp; Schemes</span>
                </li>
                <li className="flex items-center space-x-2.5 p-2.5 rounded-[12px] bg-[#F5F5F5]">
                  <span className="text-base">💬</span> <span>Saved AI Conversations &amp; Explanations</span>
                </li>
                <li className="flex items-center space-x-2.5 p-2.5 rounded-[12px] bg-[#F5F5F5]">
                  <span className="text-base">📊</span> <span>Downloaded Eligibility Reports</span>
                </li>
                <li className="flex items-center space-x-2.5 p-2.5 rounded-[12px] bg-[#F5F5F5]">
                  <span className="text-base">🗺️</span> <span>Application Roadmaps &amp; Tracker</span>
                </li>
              </ul>
            </div>

            {/* Visual Progress Tracker Example */}
            <div className="bg-[#1E1B22] text-white p-4 sm:p-5 rounded-[18px] space-y-2.5 border border-[#333333] mt-2">
              <span className="text-[10px] uppercase font-mono text-[#AAAAAA] tracking-wider block font-bold">Application Roadmap Example</span>
              <p className="text-xs font-extrabold text-white">PM Kisan Application Status:</p>
              <div className="text-[10px] sm:text-[11px] font-bold text-[#CCCCCC] flex items-center flex-wrap gap-1.5 pt-1">
                <span className="text-[#3DBE64]">✅ Verified</span> →
                <span className="text-[#3DBE64]">✅ Documents Ready</span> →
                <span className="text-[#FF7A00]">🟡 Submitted</span> →
                <span className="text-[#888888]">⚪ Approval Pending</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
