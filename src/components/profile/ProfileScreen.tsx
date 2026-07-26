/**
 * CivicSense AI - ProfileScreen Component
 * Editable citizen profile (privacy-first stance: explicitly excludes Aadhaar, PAN, Bank Details)
 * Citizen Workspace tabs: Saved Schemes, Saved Chats, Eligibility Reports
 */

import React, { useState } from 'react';
import { User, ShieldCheck, Bookmark, MessageSquare, FileCheck2, Save, Sparkles, Check, Globe, Sliders } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { INDIAN_STATES, INDIAN_UNION_TERRITORIES } from '../../constants/states';

export const ProfileScreen: React.FC = () => {
  const { user, updateProfile, switchRoleDemo } = useAuth();
  const { savedPolicyIds, openSchemeInChatbot, targetLanguage, setTargetLanguage } = useApp();

  const [activeTab, setActiveTab] = useState<'profile' | 'saved' | 'reports'>('profile');
  const [saving, setSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Form states
  const [name, setName] = useState(user?.name || '');
  const [age, setAge] = useState(user?.age || 30);
  const [gender, setGender] = useState(user?.gender || 'Not Specified');
  const [occupation, setOccupation] = useState(user?.occupation || 'Self-Employed');
  const [annualIncome, setAnnualIncome] = useState(user?.annualIncome || 250000);
  const [state, setState] = useState(user?.state || 'Delhi');
  const [district, setDistrict] = useState(user?.district || 'New Delhi');
  const [category, setCategory] = useState(user?.category || 'General');

  // Keep form fields synced when user object loads or updates
  React.useEffect(() => {
    if (user) {
      if (user.name) setName(user.name);
      if (user.age) setAge(user.age);
      if (user.gender) setGender(user.gender);
      if (user.occupation) setOccupation(user.occupation);
      if (user.annualIncome !== undefined) setAnnualIncome(user.annualIncome);
      if (user.state) setState(user.state);
      if (user.district) setDistrict(user.district);
      if (user.category) setCategory(user.category);
    }
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    try {
      await updateProfile({
        name,
        age: Number(age),
        gender,
        occupation,
        annualIncome: Number(annualIncome),
        state,
        district,
        category,
        preferredLanguage: targetLanguage
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to update profile:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-24 md:pb-8">
      {/* Citizen Header Card */}
      <div className="bg-[#1E1B22] text-white rounded-[24px] p-6 md:p-8 relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-[#FF4D0D] text-white font-bold text-2xl flex items-center justify-center border-2 border-white/20 shadow-md">
              {user?.name.charAt(0) || 'C'}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl md:text-2xl font-bold">{user?.name}</h1>
                <span className="bg-[#FF4D0D]/20 text-[#FF4D0D] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border border-[#FF4D0D]/30">
                  {user?.role}
                </span>
              </div>
              <p className="text-xs text-[#999999] mt-0.5">{user?.email}</p>
              <p className="text-xs text-[#FF4D0D] font-medium mt-1">
                {user?.occupation} • {user?.state} • ₹{user?.annualIncome?.toLocaleString('en-IN')}/yr
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => switchRoleDemo('CITIZEN')}
              className={`px-3 py-1.5 rounded-[12px] text-xs font-semibold ${user?.role === 'CITIZEN' ? 'bg-[#FF4D0D] text-white' : 'bg-[#333333] text-[#999999]'}`}
            >
              Citizen View
            </button>
            <button
              onClick={() => switchRoleDemo('OFFICER')}
              className={`px-3 py-1.5 rounded-[12px] text-xs font-semibold ${user?.role === 'OFFICER' ? 'bg-[#FF4D0D] text-white' : 'bg-[#333333] text-[#999999]'}`}
            >
              Officer View
            </button>
          </div>
        </div>

        {/* Explicit Privacy Banner Notice */}
        <div className="mt-6 p-3 rounded-[16px] bg-[#FFFFFF]/10 border border-white/10 flex items-center space-x-2 text-xs text-[#3DBE64] font-medium">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Privacy Guaranteed: We NEVER ask for or store your Aadhaar number, PAN card, or bank account details.</span>
        </div>
      </div>

      {/* Workspace Tabs Header */}
      <div className="flex items-center space-x-2 border-b border-[#ECECEC] pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
            activeTab === 'profile'
              ? 'bg-[#1E1B22] text-white'
              : 'text-[#666666] hover:bg-[#F5F5F5]'
          }`}
        >
          <User className="w-3.5 h-3.5 inline mr-1.5" /> Profile Settings
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
            activeTab === 'saved'
              ? 'bg-[#1E1B22] text-white'
              : 'text-[#666666] hover:bg-[#F5F5F5]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5 inline mr-1.5" /> Saved Schemes ({savedPolicyIds.length})
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
            activeTab === 'reports'
              ? 'bg-[#1E1B22] text-white'
              : 'text-[#666666] hover:bg-[#F5F5F5]'
          }`}
        >
          <FileCheck2 className="w-3.5 h-3.5 inline mr-1.5" /> Eligibility Reports
        </button>
      </div>

      {/* Tab 1: Profile Settings Form */}
      {activeTab === 'profile' && (
        <form onSubmit={handleSaveProfile} className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 md:p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
          <div className="flex items-center justify-between border-b border-[#ECECEC] pb-4">
            <div>
              <h2 className="text-base font-bold text-[#181818]">Citizen Attribute Profile</h2>
              <p className="text-xs text-[#666666]">Used by Eligibility Rule Engine & AI Coordinator to personalize recommendations.</p>
            </div>

            {saveSuccess && (
              <span className="text-xs font-bold text-[#3DBE64] flex items-center bg-[#3DBE64]/10 px-3 py-1 rounded-full">
                <Check className="w-3.5 h-3.5 mr-1" /> Profile Saved!
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Age (Years)</label>
              <input
                type="number"
                value={age}
                onChange={e => setAge(Number(e.target.value))}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Gender</label>
              <select
                value={gender}
                onChange={e => setGender(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other / Transgender</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Occupation</label>
              <input
                type="text"
                value={occupation}
                onChange={e => setOccupation(e.target.value)}
                placeholder="e.g. Farmer, Student, Entrepreneur, Laborer"
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Annual Household Income (₹ INR)</label>
              <input
                type="number"
                value={annualIncome}
                onChange={e => setAnnualIncome(Number(e.target.value))}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">State / Union Territory</label>
              <select
                value={state}
                onChange={e => setState(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
              >
                <optgroup label="States (28)">
                  {INDIAN_STATES.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </optgroup>
                <optgroup label="Union Territories (8)">
                  {INDIAN_UNION_TERRITORIES.map(ut => (
                    <option key={ut} value={ut}>{ut}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">District</label>
              <input
                type="text"
                value={district}
                onChange={e => setDistrict(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Reservation Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
              >
                <option value="General">General</option>
                <option value="EWS">Economically Weaker Section (EWS)</option>
                <option value="OBC">Other Backward Class (OBC)</option>
                <option value="SC">Scheduled Caste (SC)</option>
                <option value="ST">Scheduled Tribe (ST)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-[#ECECEC] flex items-center justify-between">
            <span className="text-[11px] text-[#999999]">No private identifiers requested.</span>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-[12px] bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 text-white font-bold text-xs transition-all shadow-sm flex items-center"
            >
              <Save className="w-3.5 h-3.5 mr-1.5" /> {saving ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Saved Schemes */}
      {activeTab === 'saved' && (
        <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] space-y-4">
          <h2 className="text-base font-bold text-[#181818]">Saved Citizen Schemes ({savedPolicyIds.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedPolicyIds.map(id => (
              <div
                key={id}
                onClick={() => openSchemeInChatbot(id)}
                className="p-4 rounded-[16px] bg-[#F5F5F5] border border-[#ECECEC] hover:border-[#FF4D0D] cursor-pointer transition-all flex items-center justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase bg-[#FF4D0D]/10 text-[#FF4D0D] px-2 py-0.5 rounded-full">
                    Saved Scheme
                  </span>
                  <h3 className="text-xs font-bold text-[#181818] mt-1.5 uppercase">{id.replace('-', ' ')}</h3>
                  <p className="text-[11px] text-[#666666]">Click to open AI summary & roadmap in Chatbot</p>
                </div>
                <Bookmark className="w-5 h-5 text-[#FF4D0D] fill-[#FF4D0D]" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Eligibility Reports */}
      {activeTab === 'reports' && (
        <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] space-y-4">
          <h2 className="text-base font-bold text-[#181818]">Generated Eligibility Reports</h2>
          <div className="p-4 rounded-[16px] bg-[#F5F5F5] border border-[#ECECEC] text-xs text-[#666666] leading-relaxed">
            <p className="font-bold text-[#181818] mb-1">PM-KISAN Income Support: 100/100 (Fully Eligible)</p>
            <p>Evaluated against annual income ₹1,80,000, Farmer occupation in Maharashtra. All rules satisfied.</p>
          </div>
          <div className="p-4 rounded-[16px] bg-[#F5F5F5] border border-[#ECECEC] text-xs text-[#666666] leading-relaxed">
            <p className="font-bold text-[#181818] mb-1">PM-Surya Ghar Rooftop Solar: 100/100 (Fully Eligible)</p>
            <p>Eligible for up to ₹78,000 rooftop solar grant and 300 units free monthly electricity.</p>
          </div>
        </div>
      )}
    </div>
  );
};
