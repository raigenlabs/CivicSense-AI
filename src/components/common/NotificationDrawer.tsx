/**
 * CivicSense AI - Notification Drawer Component
 * Slide-over panel for user notifications
 */

import React from 'react';
import { X, Bell, CheckCircle2, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NotificationDrawer: React.FC = () => {
  const {
    notifications,
    notificationDrawerOpen,
    setNotificationDrawerOpen,
    markNotifRead,
    openSchemeInChatbot
  } = useApp();

  if (!notificationDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in">
      <div className="w-full max-w-md bg-[#FFFFFF] h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-5 border-b border-[#ECECEC] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-[#FF4D0D]" />
            <h2 className="text-lg font-bold text-[#181818]">Notifications</h2>
          </div>
          <button
            onClick={() => setNotificationDrawerOpen(false)}
            className="p-1.5 rounded-full hover:bg-[#F5F5F5] text-[#666666]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="p-5 overflow-y-auto flex-1 space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-12 text-[#999999]">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm font-medium">No new notifications</p>
            </div>
          ) : (
            notifications.map(n => (
              <div
                key={n.id}
                onClick={() => {
                  markNotifRead(n.id);
                  if (n.policyId) {
                    openSchemeInChatbot(n.policyId);
                    setNotificationDrawerOpen(false);
                  }
                }}
                className={`p-4 rounded-[20px] border cursor-pointer transition-all ${
                  n.read
                    ? 'bg-[#FFFFFF] border-[#ECECEC] opacity-75'
                    : 'bg-[#FF4D0D]/5 border-[#FF4D0D]/20 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between mb-1.5">
                  <div className="flex items-center space-x-2">
                    {n.type === 'SCHEME_MATCH' && <CheckCircle2 className="w-4 h-4 text-[#3DBE64]" />}
                    {n.type === 'DEADLINE_ALERT' && <AlertTriangle className="w-4 h-4 text-[#FF4D0D]" />}
                    {n.type === 'VERIFICATION_ALERT' && <ShieldCheck className="w-4 h-4 text-[#181818]" />}
                    <h3 className="text-xs font-bold text-[#181818]">{n.title}</h3>
                  </div>
                  <span className="text-[10px] text-[#999999]">
                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-[#666666] leading-relaxed mb-2">{n.message}</p>
                {n.policyId && (
                  <span className="inline-flex items-center text-[11px] font-bold text-[#FF4D0D] hover:underline">
                    View Policy Context <ArrowRight className="w-3 h-3 ml-1" />
                  </span>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#ECECEC] bg-[#F5F5F5] text-center text-xs text-[#999999]">
          Real-time government policy updates & blockchain logs
        </div>
      </div>
    </div>
  );
};
