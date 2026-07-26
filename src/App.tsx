/**
 * civic - App Root Component
 * Controls Landing Page (signed-out), AuthScreen (/login), Profile Completion, and Main Dashboard Layout
 */

import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import { LandingPage } from './components/landing/LandingPage';
import { AuthScreen } from './components/auth/AuthScreen';
import { CompleteProfileModal } from './components/auth/CompleteProfileModal';
import { Header } from './components/common/Header';
import { Navigation } from './components/common/Navigation';
import { NotificationDrawer } from './components/common/NotificationDrawer';
import { FeedScreen } from './components/feed/FeedScreen';
import { ChatbotScreen } from './components/chat/ChatbotScreen';
import { ProfileScreen } from './components/profile/ProfileScreen';
import { EligibilityChecker } from './components/secondary/EligibilityChecker';
import { ScenarioSimulator } from './components/secondary/ScenarioSimulator';
import { PolicyComparison } from './components/secondary/PolicyComparison';
import { TrustVerificationModal } from './components/secondary/TrustVerificationModal';
import { GovAnalyticsDashboard } from './components/analytics/GovAnalyticsDashboard';
import { PolicyUploadModal } from './components/officer/PolicyUploadModal';

const MainLayout: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#181818] font-sans antialiased selection:bg-[#FF4D0D]/20 flex flex-col">
      {/* Sticky Header */}
      <Header />

      {/* Main Container Layout with Mobile Bottom Padding Clearance */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 md:px-8 py-4 sm:py-6 flex flex-col md:flex-row gap-4 sm:gap-6 pb-20 md:pb-6">
        {/* Navigation Sidebar / Mobile Bottom Bar */}
        <Navigation />

        {/* View Switcher Container */}
        <main className="flex-1 min-w-0">
          {activeTab === 'feed' && <FeedScreen />}
          {activeTab === 'chatbot' && <ChatbotScreen />}
          {activeTab === 'profile' && <ProfileScreen />}
          {activeTab === 'eligibility' && <EligibilityChecker />}
          {activeTab === 'scenario' && <ScenarioSimulator />}
          {activeTab === 'compare' && <PolicyComparison />}
          {activeTab === 'trust' && <TrustVerificationModal />}
          {activeTab === 'analytics' && <GovAnalyticsDashboard />}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <NotificationDrawer />
      <PolicyUploadModal />
    </div>
  );
};

const AppContent: React.FC = () => {
  const { user, loading, needsProfileCompletion, setNeedsProfileCompletion } = useAuth();
  const [authView, setAuthView] = useState<'landing' | 'login'>('landing');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="flex items-center space-x-3 text-[#FF4D0D] font-bold text-sm">
          <div className="w-6 h-6 rounded-full border-2 border-[#FF4D0D] border-t-transparent animate-spin" />
          <span>Loading civic...</span>
        </div>
      </div>
    );
  }

  // Signed Out Flow
  if (!user) {
    if (authView === 'login') {
      return <AuthScreen onSuccess={() => setAuthView('landing')} onNavigateHome={() => setAuthView('landing')} />;
    }
    return (
      <LandingPage
        onLoginClick={() => setAuthView('login')}
        onGetStartedClick={() => setAuthView('login')}
      />
    );
  }

  // Signed In Flow
  return (
    <>
      <MainLayout />
      {needsProfileCompletion && (
        <CompleteProfileModal onComplete={() => setNeedsProfileCompletion(false)} />
      )}
    </>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
