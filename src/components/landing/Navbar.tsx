/**
 * civic - Landing Navbar
 */

import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { CivicLogo } from '../common/CivicLogo';

interface NavbarProps {
  onLoginClick: () => void;
  onGetStartedClick: () => void;
}

export const LandingNavbar: React.FC<NavbarProps> = ({ onLoginClick, onGetStartedClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#ECECEC] px-3 sm:px-6 py-2.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Exact Civic Logo pill */}
        <div className="flex items-center space-x-2.5 cursor-pointer" onClick={onGetStartedClick}>
          <CivicLogo size="md" />
          <span className="text-[10px] font-bold text-[#666666] hidden sm:inline-block tracking-wide border-l border-[#ECECEC] pl-2.5 py-0.5">
            Government Schemes, Simplified
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center space-x-6 text-xs font-bold text-[#181818]">
          <a href="#features" className="hover:text-[#FF4D0D] transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-[#FF4D0D] transition-colors">How It Works</a>
          <a href="#ai-agents" className="hover:text-[#FF4D0D] transition-colors">AI Agents</a>
          <a href="#trust-blockchain" className="hover:text-[#FF4D0D] transition-colors">Trust &amp; Blockchain</a>
          <a href="#for-government" className="hover:text-[#FF4D0D] transition-colors">For Government</a>
          <a href="#faq" className="hover:text-[#FF4D0D] transition-colors">FAQ</a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            onClick={onLoginClick}
            className="px-3 sm:px-4 py-2 rounded-[12px] text-xs font-bold text-[#181818] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
          >
            Login
          </button>
          <button
            onClick={onGetStartedClick}
            className="px-3.5 sm:px-4.5 py-2 rounded-[12px] bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 text-white text-xs font-bold transition-all shadow-xs flex items-center space-x-1.5 cursor-pointer active:scale-95"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5 hidden sm:inline-block" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-[10px] text-[#181818] hover:bg-[#F5F5F5] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#ECECEC] mt-2 pt-3 pb-4 px-2 space-y-3 bg-[#FFFFFF] animate-in slide-in-from-top-2">
          <div className="flex flex-col space-y-2 text-xs font-bold text-[#181818]">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-[8px] hover:bg-[#F5F5F5]"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-[8px] hover:bg-[#F5F5F5]"
            >
              How It Works
            </a>
            <a
              href="#ai-agents"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-[8px] hover:bg-[#F5F5F5]"
            >
              AI Agents
            </a>
            <a
              href="#trust-blockchain"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-[8px] hover:bg-[#F5F5F5]"
            >
              Trust &amp; Blockchain
            </a>
            <a
              href="#for-government"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-[8px] hover:bg-[#F5F5F5]"
            >
              For Government
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-[8px] hover:bg-[#F5F5F5]"
            >
              FAQ
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
