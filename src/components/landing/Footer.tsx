/**
 * civic - Landing Footer
 */

import React from 'react';
import { CivicLogo } from '../common/CivicLogo';

export const LandingFooter: React.FC = () => {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#ECECEC] py-10 md:py-16 text-[#181818]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8 md:space-y-12">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-3 sm:col-span-2 md:col-span-1">
            <div className="flex items-center space-x-2">
              <CivicLogo size="md" />
            </div>
            <p className="text-xs text-[#666666] leading-relaxed">
              India's AI-powered multi-agent government scheme assistant with Polygon blockchain verification.
            </p>
          </div>

          {/* Column 1: Product */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-[#181818] uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-xs text-[#666666] font-medium">
              <li><a href="#features" className="hover:text-[#FF4D0D] transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-[#FF4D0D] transition-colors">How It Works</a></li>
              <li><a href="#trust-blockchain" className="hover:text-[#FF4D0D] transition-colors">AI Trust Dashboard</a></li>
              <li><a href="#for-government" className="hover:text-[#FF4D0D] transition-colors">For Government</a></li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-[#181818] uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-xs text-[#666666] font-medium">
              <li><span className="hover:text-[#FF4D0D] cursor-pointer">About civic</span></li>
              <li><span className="hover:text-[#FF4D0D] cursor-pointer">Privacy Policy</span></li>
              <li><span className="hover:text-[#FF4D0D] cursor-pointer">Terms of Service</span></li>
              <li><span className="hover:text-[#FF4D0D] cursor-pointer">Contact &amp; Support</span></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-[#181818] uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-xs text-[#666666] font-medium">
              <li><a href="#faq" className="hover:text-[#FF4D0D] transition-colors">FAQ</a></li>
              <li><a href="#features" className="hover:text-[#FF4D0D] transition-colors">Supported Languages</a></li>
              <li><a href="#trust-blockchain" className="hover:text-[#FF4D0D] transition-colors">Blockchain Verification Guide</a></li>
            </ul>
          </div>

        </div>

        {/* Center Tagline */}
        <div className="text-center pt-4 border-t border-[#ECECEC]">
          <p className="text-xs font-bold text-[#FF4D0D] uppercase tracking-wider">
            Government Schemes, Simplified — For Every Citizen, In Every Language.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-2 border-t border-[#ECECEC] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#888888] font-medium gap-2 text-center sm:text-left">
          <p>© 2026 civic. Built for citizens, verified for trust. No Aadhaar. No confusion. Just answers.</p>
          <div className="flex space-x-4">
            <span className="hover:underline cursor-pointer">Privacy First</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Polygon Verified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
