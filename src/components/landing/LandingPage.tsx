/**
 * CivicSense AI - LandingPage Component
 * Composes all 17 verbatim landing sections in exact specified order
 */

import React from 'react';
import { LandingNavbar } from './Navbar';
import { HeroSection } from './Hero';
import { ProblemSection } from './Problem';
import { SolutionSection } from './Solution';
import { HowItWorksSection } from './HowItWorks';
import { FeaturesSection } from './Features';
import { AIAgentsSection } from './AIAgents';
import { EligibilityEngineSection } from './EligibilityEngine';
import { TrustBlockchainSection } from './TrustBlockchain';
import { NotificationsWorkspaceSection } from './NotificationsWorkspace';
import { ForGovernmentSection } from './ForGovernment';
import { SecurityPrivacySection } from './SecurityPrivacy';
import { LanguageAccessibilitySection } from './LanguageAccessibility';
import { StatsSection } from './Stats';
import { FAQSection } from './FAQ';
import { FinalCTASection } from './FinalCTA';
import { LandingFooter } from './Footer';

interface LandingPageProps {
  onLoginClick: () => void;
  onGetStartedClick: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, onGetStartedClick }) => {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#181818] font-sans antialiased selection:bg-[#FF4D0D]/20">
      {/* 4.1 Navbar */}
      <LandingNavbar onLoginClick={onLoginClick} onGetStartedClick={onGetStartedClick} />

      {/* 4.2 Hero */}
      <HeroSection onCTAClick={onGetStartedClick} />

      {/* 4.3 Problem */}
      <ProblemSection />

      {/* 4.4 Solution / Value Proposition */}
      <SolutionSection />

      {/* 4.5 How It Works */}
      <HowItWorksSection />

      {/* 4.6 Features (13 AI Features) */}
      <FeaturesSection />

      {/* 4.7 AI Agents / Architecture */}
      <AIAgentsSection />

      {/* 4.8 Eligibility Engine */}
      <EligibilityEngineSection />

      {/* 4.9 Trust & Blockchain */}
      <TrustBlockchainSection />

      {/* 4.10 Notifications & Workspace */}
      <NotificationsWorkspaceSection />

      {/* 4.11 For Government */}
      <ForGovernmentSection onLoginClick={onLoginClick} />

      {/* 4.12 Security & Privacy */}
      <SecurityPrivacySection />

      {/* 4.13 Language & Accessibility */}
      <LanguageAccessibilitySection />

      {/* 4.14 Stats */}
      <StatsSection />

      {/* 4.15 FAQ */}
      <FAQSection />

      {/* 4.16 Final CTA */}
      <FinalCTASection onCTAClick={onGetStartedClick} onGovClick={onLoginClick} />

      {/* 4.17 Footer */}
      <LandingFooter />
    </div>
  );
};
