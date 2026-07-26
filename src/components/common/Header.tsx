/**
 * civic - App Header Component
 * Top bar with logo, search trigger, language selector, notification bell, user avatar & role badge
 */

import React, { useState } from 'react';
import { Search, Bell, Globe, UserCheck, Shield, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { CivicLogo } from './CivicLogo';

export const Header: React.FC = () => {
  const { user, switchRoleDemo, logout } = useAuth();
  const {
    unreadNotifCount,
    setNotificationDrawerOpen,
    searchQuery,
    setSearchQuery,
    targetLanguage,
    setTargetLanguage,
    setActiveTab
  } = useApp();

  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिंदी (Hindi)' },
    { code: 'mr', label: 'मराठी (Marathi)' },
    { code: 'gu', label: 'ગુજરાતી (Gujarati)' },
    { code: 'ta', label: 'தமிழ் (Tamil)' },
    { code: 'te', label: 'తెలుగు (Telugu)' }
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-[#ECECEC] px-3 sm:px-6 py-2.5 flex items-center justify-between shadow-xs">
      {/* Left Branding */}
      <div className="flex items-center space-x-2 sm:space-x-3 cursor-pointer shrink-0" onClick={() => setActiveTab('feed')}>
        <CivicLogo size="md" />
        <p className="text-[10px] sm:text-[11px] text-[#999999] font-medium hidden md:block border-l border-[#ECECEC] pl-2.5">
          Citizen Policy Platform
        </p>
      </div>

      {/* Center Search Input Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-6 relative">
        <Search className="w-4 h-4 text-[#999999] absolute left-3.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search schemes, benefits, policies..."
          className="w-full bg-[#F5F5F5] text-[#181818] placeholder-[#999999] text-xs sm:text-sm pl-10 pr-4 py-2 rounded-[12px] border border-transparent focus:border-[#FF4D0D] focus:outline-none transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 text-xs text-[#999999] hover:text-[#181818]"
          >
            Clear
          </button>
        )}
      </div>

      {/* Right Action Controls */}
      <div className="flex items-center space-x-1.5 sm:space-x-2.5 shrink-0">
        {/* Language Selector */}
        <div className="relative">
          <div className="flex items-center bg-[#F5F5F5] rounded-[10px] sm:rounded-[12px] px-2 sm:px-2.5 py-1.5 text-xs text-[#181818] border border-[#ECECEC]">
            <Globe className="w-3.5 h-3.5 text-[#666666] mr-1 hidden sm:inline" />
            <select
              value={targetLanguage}
              onChange={e => setTargetLanguage(e.target.value)}
              className="bg-transparent text-[11px] sm:text-xs text-[#181818] font-medium focus:outline-none cursor-pointer pr-1"
            >
              {languages.map(l => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Notification Bell Button */}
        <button
          onClick={() => setNotificationDrawerOpen(true)}
          className="relative p-2 bg-[#F5F5F5] hover:bg-[#ECECEC] rounded-full text-[#181818] transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4 text-[#181818]" />
          {unreadNotifCount > 0 && (
            <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-[#FF4D0D] text-white font-bold text-[9px] rounded-full flex items-center justify-center animate-pulse">
              {unreadNotifCount}
            </span>
          )}
        </button>

        {/* Role Switcher & User Avatar */}
        <div className="relative">
          <button
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            className="flex items-center space-x-1.5 sm:space-x-2 pl-1.5 pr-2 py-1 sm:py-1.5 rounded-[12px] bg-[#F5F5F5] hover:bg-[#ECECEC] transition-all border border-[#ECECEC]"
          >
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#1E1B22] text-white flex items-center justify-center text-xs font-bold shrink-0">
              {user?.name.charAt(0) || 'U'}
            </div>
            <div className="text-left hidden lg:block">
              <p className="text-xs font-semibold text-[#181818] leading-tight truncate max-w-[100px]">{user?.name.split(' ')[0]}</p>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${
                user?.role === 'OFFICER' ? 'text-[#FF4D0D]' : user?.role === 'ADMIN' ? 'text-[#3DBE64]' : 'text-[#666666]'
              }`}>
                {user?.role || 'CITIZEN'}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#666666]" />
          </button>

          {/* Role Dropdown Menu */}
          {roleMenuOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-[#FFFFFF] border border-[#ECECEC] rounded-[16px] shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-1.5 border-b border-[#ECECEC]">
                <p className="text-xs font-semibold text-[#181818]">{user?.name}</p>
                <p className="text-[11px] text-[#666666]">{user?.email}</p>
              </div>

              <div className="p-1">
                <p className="text-[10px] uppercase font-bold text-[#999999] px-2.5 py-1">Switch Demo Role</p>
                <button
                  onClick={() => { switchRoleDemo('CITIZEN'); setRoleMenuOpen(false); }}
                  className={`w-full text-left px-2.5 py-1.5 text-xs rounded-[8px] flex items-center justify-between ${
                    user?.role === 'CITIZEN' ? 'bg-[#FF4D0D]/10 font-bold text-[#FF4D0D]' : 'hover:bg-[#F5F5F5] text-[#181818]'
                  }`}
                >
                  <span className="flex items-center"><UserCheck className="w-3.5 h-3.5 mr-2" /> Citizen</span>
                  {user?.role === 'CITIZEN' && <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0D]"></span>}
                </button>

                <button
                  onClick={() => { switchRoleDemo('OFFICER'); setRoleMenuOpen(false); }}
                  className={`w-full text-left px-2.5 py-1.5 text-xs rounded-[8px] flex items-center justify-between ${
                    user?.role === 'OFFICER' ? 'bg-[#FF4D0D]/10 font-bold text-[#FF4D0D]' : 'hover:bg-[#F5F5F5] text-[#181818]'
                  }`}
                >
                  <span className="flex items-center"><Shield className="w-3.5 h-3.5 mr-2" /> Officer</span>
                  {user?.role === 'OFFICER' && <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0D]"></span>}
                </button>

                <button
                  onClick={() => { switchRoleDemo('ADMIN'); setRoleMenuOpen(false); }}
                  className={`w-full text-left px-2.5 py-1.5 text-xs rounded-[8px] flex items-center justify-between ${
                    user?.role === 'ADMIN' ? 'bg-[#FF4D0D]/10 font-bold text-[#FF4D0D]' : 'hover:bg-[#F5F5F5] text-[#181818]'
                  }`}
                >
                  <span className="flex items-center"><Shield className="w-3.5 h-3.5 mr-2 text-[#3DBE64]" /> Admin</span>
                  {user?.role === 'ADMIN' && <span className="w-1.5 h-1.5 rounded-full bg-[#3DBE64]"></span>}
                </button>
              </div>

              <div className="border-t border-[#ECECEC] pt-1 px-1">
                <button
                  onClick={() => { setActiveTab('profile'); setRoleMenuOpen(false); }}
                  className="w-full text-left px-2.5 py-1.5 text-xs text-[#181818] hover:bg-[#F5F5F5] rounded-[8px]"
                >
                  Edit Citizen Profile
                </button>
                <button
                  onClick={() => { logout(); setRoleMenuOpen(false); }}
                  className="w-full text-left px-2.5 py-1.5 text-xs text-[#FF5C5C] hover:bg-[#FF5C5C]/10 rounded-[8px] font-bold"
                >
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
