/**
 * civic - 13 AI Features Section
 */

import React from 'react';
import {
  MessageSquare, Search, FileText, Mic, Brain, Scale, GitCompare,
  MapPin, Sparkles, Sliders, ShieldCheck, Radio, Globe
} from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: MessageSquare,
      title: '💬 Natural Language Chat',
      desc: "Ask questions the way you'd ask a friend — no complex drop-down menus, no rigid keyword search."
    },
    {
      icon: Search,
      title: '🔍 AI Semantic Search',
      desc: 'Search "loan for women" and find "Women Entrepreneur Financial Assistance" — even if exact words don\'t match.'
    },
    {
      icon: FileText,
      title: '📝 Instant Policy Summarization',
      desc: 'Turn 40-page government PDFs into a 2-minute plain-language summary — benefits, eligibility, and documents.'
    },
    {
      icon: Mic,
      title: '🎙️ Voice Chat Support',
      desc: 'Speak your question in your regional language and hear spoken answers back — designed for accessibility.'
    },
    {
      icon: Brain,
      title: '🧠 Context Memory & Follow-ups',
      desc: 'Ask "What documents are required?" right after — the AI remembers you\'re still discussing the same scheme.'
    },
    {
      icon: Scale,
      title: '⚖️ AI Policy Comparison',
      desc: 'Compare two schemes side-by-side — eligibility, benefits, documents, and deadlines — in one clear table.'
    },
    {
      icon: GitCompare,
      title: '🔄 AI Change Detection',
      desc: 'When a policy updates from Version 3 to Version 4, AI tells you exactly what changed — no re-reading needed.'
    },
    {
      icon: MapPin,
      title: '🗺️ AI Application Guide',
      desc: 'Get a personal, step-by-step roadmap for applying — from collecting documents to tracking submission.'
    },
    {
      icon: Sparkles,
      title: '🎯 Smart Scheme Recommendations',
      desc: 'Ranked suggestions tailored to your occupation, income, age, and location.'
    },
    {
      icon: Sliders,
      title: '🔮 AI Scenario Simulator',
      desc: '"If I start a business next year, what schemes would I qualify for?" — simulate life changes and see eligibility.'
    },
    {
      icon: ShieldCheck,
      title: '🛡️ AI Trust Dashboard',
      desc: 'See full authenticity reports — verification status, version, department, and Polygon blockchain confirmation.'
    },
    {
      icon: Radio,
      title: '📡 Autonomous Policy Monitoring',
      desc: 'AI watches government portals, processes new policies immediately, and alerts eligible citizens.'
    },
    {
      icon: Globe,
      title: '🌐 Multilingual Everything',
      desc: 'Every chat, summary, and document — instantly available in Hindi, Marathi, Gujarati, Tamil, Telugu, and more.'
    }
  ];

  return (
    <section id="features" className="bg-[#FFFFFF] py-14 md:py-24 border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 md:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF4D0D]/10 text-[#FF4D0D] text-xs font-extrabold uppercase tracking-wider">
            13 Core AI Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181818] tracking-tight">
            Everything You Need, In One Assistant
          </h2>
          <p className="text-xs sm:text-base text-[#666666] font-medium max-w-2xl mx-auto">
            13 AI-powered features working together behind a single conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {features.map((f, i) => {
            const IconComp = f.icon;
            return (
              <div
                key={i}
                className="group bg-[#F5F5F5] rounded-[20px] sm:rounded-[22px] p-5 border border-[#ECECEC] space-y-3 hover:border-[#FF4D0D]/40 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[12px] bg-[#FF4D0D]/10 text-[#FF4D0D] ring-1 ring-[#FF4D0D]/20 flex items-center justify-center font-bold group-hover:bg-[#FF4D0D] group-hover:text-white transition-colors duration-300">
                    <IconComp className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h3 className="font-extrabold text-xs sm:text-sm text-[#181818] tracking-tight">{f.title}</h3>
                  <p className="text-xs text-[#666666] leading-relaxed font-normal">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
