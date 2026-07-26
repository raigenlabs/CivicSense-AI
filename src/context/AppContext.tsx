/**
 * CivicSense AI - App Context
 * Navigation, Active Policy Context, Notifications, Saved Items, Voice Preferences
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppNotification, PolicyScheme } from '../types';

export type AppTab = 'feed' | 'chatbot' | 'profile' | 'eligibility' | 'scenario' | 'compare' | 'analytics' | 'trust';

interface AppContextType {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  activePolicyId: string | null;
  setActivePolicyId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  notifications: AppNotification[];
  unreadNotifCount: number;
  markNotifRead: (id: string) => void;
  notificationDrawerOpen: boolean;
  setNotificationDrawerOpen: (open: boolean) => void;
  savedPolicyIds: string[];
  toggleSavePolicy: (id: string) => void;
  targetLanguage: string;
  setTargetLanguage: (lang: string) => void;
  isSpeechEnabled: boolean;
  setIsSpeechEnabled: (enabled: boolean) => void;
  openSchemeInChatbot: (policyId: string) => void;
  showPolicyUploadModal: boolean;
  setShowPolicyUploadModal: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<AppTab>('feed');
  const [activePolicyId, setActivePolicyId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState<boolean>(false);
  const [savedPolicyIds, setSavedPolicyIds] = useState<string[]>(['pm-kisan', 'ayushman-bharat']);
  const [targetLanguage, setTargetLanguage] = useState<string>('en');
  const [isSpeechEnabled, setIsSpeechEnabled] = useState<boolean>(false);
  const [showPolicyUploadModal, setShowPolicyUploadModal] = useState<boolean>(false);

  // Load notifications from server
  useEffect(() => {
    async function loadNotifications() {
      try {
        const res = await fetch('/api/notification');
        const data = await res.json();
        if (data.success) {
          setNotifications(data.data);
        }
      } catch (err) {
        console.error('Failed to load notifications:', err);
      }
    }
    loadNotifications();
  }, []);

  const unreadNotifCount = notifications.filter(n => !n.read).length;

  const markNotifRead = async (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    try {
      await fetch(`/api/notification/${id}/read`, { method: 'PUT' });
    } catch (err) {
      console.error(err);
    }
  };

  const toggleSavePolicy = (id: string) => {
    setSavedPolicyIds(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const openSchemeInChatbot = (policyId: string) => {
    setActivePolicyId(policyId);
    setActiveTab('chatbot');
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        activePolicyId,
        setActivePolicyId,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        notifications,
        unreadNotifCount,
        markNotifRead,
        notificationDrawerOpen,
        setNotificationDrawerOpen,
        savedPolicyIds,
        toggleSavePolicy,
        targetLanguage,
        setTargetLanguage,
        isSpeechEnabled,
        setIsSpeechEnabled,
        openSchemeInChatbot,
        showPolicyUploadModal,
        setShowPolicyUploadModal
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
