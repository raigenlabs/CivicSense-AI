/**
 * civic - FeedScreen Component
 * Personalized policy scheme feed ranked by user profile attributes
 */

import React, { useState, useEffect } from 'react';
import { Search, Filter, Sparkles, AlertCircle } from 'lucide-react';
import { PolicyScheme } from '../../types';
import { SchemeCard } from './SchemeCard';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export const FeedScreen: React.FC = () => {
  const { user, token } = useAuth();
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, setActiveTab } = useApp();

  const [policies, setPolicies] = useState<{ policy: PolicyScheme; matchScore: number; matchReason: string }[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const categories = ['All', 'Agriculture', 'Health', 'Business', 'Housing', 'Education', 'Energy'];

  useEffect(() => {
    async function loadFeed() {
      setLoading(true);
      try {
        const headers: Record<string, string> = {};
        const activeToken = token || localStorage.getItem('civic_token');
        if (activeToken) headers['Authorization'] = `Bearer ${activeToken}`;
        const res = await fetch('/api/policy/recommendations', { headers });
        const data = await res.json();
        if (data.success) {
          setPolicies(data.data);
        }
      } catch (err) {
        console.error('Failed to load recommended feed:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFeed();
  }, [user, token]);

  // Filter policies by search query and category
  const filteredPolicies = policies.filter(({ policy }) => {
    const matchesCategory = selectedCategory === 'All' || policy.category.toLowerCase() === selectedCategory.toLowerCase();
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q ||
      policy.title.toLowerCase().includes(q) ||
      policy.shortDescription.toLowerCase().includes(q) ||
      policy.department.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Personalized Greeting Header Banner */}
      <div className="bg-[#1E1B22] text-white rounded-[20px] sm:rounded-[24px] p-5 sm:p-6 md:p-8 relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-[#FF4D0D]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 z-10 relative">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FF4D0D]/20 border border-[#FF4D0D]/30 text-[#FF4D0D] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Policy Feed</span>
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
              Welcome, {user?.name || 'Citizen'}
            </h1>
            <p className="text-xs sm:text-sm text-[#999999] max-w-xl leading-relaxed">
              Tailored for {user?.occupation || 'Citizens'} in {user?.state || 'India'} (Annual Income: ₹{user?.annualIncome?.toLocaleString('en-IN') || '1,80,000'}). Explore verified government schemes &amp; check eligibility instantly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0 pt-2 md:pt-0">
            <button
              onClick={() => setActiveTab('eligibility')}
              className="px-4 py-2.5 rounded-[12px] bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 text-white font-bold text-xs transition-all shadow-sm text-center cursor-pointer active:scale-95"
            >
              Check All Eligibility
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className="px-4 py-2.5 rounded-[12px] bg-[#333333] hover:bg-[#444444] text-white font-semibold text-xs transition-all border border-[#444444] text-center cursor-pointer"
            >
              Update Profile
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills & Mobile Search Input */}
      <div className="space-y-2.5">
        {/* Mobile Search Input */}
        <div className="md:hidden relative">
          <Search className="w-4 h-4 text-[#999999] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search schemes, departments, benefits..."
            className="w-full bg-[#FFFFFF] text-[#181818] placeholder-[#999999] text-xs pl-10 pr-4 py-2.5 rounded-[12px] border border-[#ECECEC] focus:border-[#FF4D0D] focus:outline-none"
          />
        </div>

        {/* Categories Bar */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs font-bold text-[#999999] mr-1 hidden sm:flex items-center shrink-0">
            <Filter className="w-3.5 h-3.5 mr-1" /> Category:
          </span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#1E1B22] text-white shadow-xs'
                  : 'bg-[#FFFFFF] text-[#666666] border border-[#ECECEC] hover:border-[#999999]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Policy Scheme Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 rounded-[20px] sm:rounded-[24px] bg-[#FFFFFF] border border-[#ECECEC] animate-pulse p-5">
              <div className="w-24 h-5 bg-[#F5F5F5] rounded-full mb-4"></div>
              <div className="w-full h-24 bg-[#F5F5F5] rounded-[16px] mb-4"></div>
              <div className="w-3/4 h-6 bg-[#F5F5F5] rounded-md mb-2"></div>
              <div className="w-1/2 h-4 bg-[#F5F5F5] rounded-md"></div>
            </div>
          ))}
        </div>
      ) : filteredPolicies.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[20px] sm:rounded-[24px] p-8 text-center max-w-md mx-auto my-6">
          <AlertCircle className="w-10 h-10 text-[#FF4D0D] mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#181818] mb-1">No schemes found</h3>
          <p className="text-xs text-[#666666] mb-4">Try clearing search filters or changing selected category.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="px-4 py-2 rounded-[12px] bg-[#FF4D0D] text-white font-bold text-xs cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredPolicies.map(({ policy, matchScore, matchReason }, idx) => (
            <SchemeCard
              key={policy.id}
              policy={policy}
              matchScore={matchScore}
              matchReason={matchReason}
              isFeatured={idx === 0 && selectedCategory === 'All' && !searchQuery}
            />
          ))}
        </div>
      )}
    </div>
  );
};
