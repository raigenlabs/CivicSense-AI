/**
 * CivicSense AI - Complete Profile Modal
 * Prompted on first-time Google sign-in or registration to collect demographic details for eligibility matching
 * Reuses existing profile form fields with clear privacy assurance.
 */

import React, { useState } from 'react';
import { Shield, Sparkles, Check, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { INDIAN_STATES, INDIAN_UNION_TERRITORIES } from '../../constants/states';

interface CompleteProfileModalProps {
  onComplete: () => void;
}

export const CompleteProfileModal: React.FC<CompleteProfileModalProps> = ({ onComplete }) => {
  const { user, updateProfile } = useAuth();

  const [age, setAge] = useState<number>(user?.age || 30);
  const [occupation, setOccupation] = useState<string>(user?.occupation || 'Self-Employed');
  const [annualIncome, setAnnualIncome] = useState<number>(user?.annualIncome || 250000);
  const [state, setState] = useState<string>(user?.state || 'Delhi');
  const [district, setDistrict] = useState<string>(user?.district || 'New Delhi');
  const [category, setCategory] = useState<string>(user?.category || 'General');
  const [preferredLanguage, setPreferredLanguage] = useState<string>(user?.preferredLanguage || 'en');
  const [saving, setSaving] = useState<boolean>(false);

  React.useEffect(() => {
    if (user) {
      if (user.age) setAge(user.age);
      if (user.occupation) setOccupation(user.occupation);
      if (user.annualIncome !== undefined) setAnnualIncome(user.annualIncome);
      if (user.state) setState(user.state);
      if (user.district) setDistrict(user.district);
      if (user.category) setCategory(user.category);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        age,
        occupation,
        annualIncome,
        state,
        district,
        category,
        preferredLanguage,
        isFirstLogin: false
      });
      onComplete();
    } catch (err) {
      console.error('Failed to complete profile:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFFFFF] rounded-[24px] max-w-lg w-full p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-[#ECECEC] space-y-5 my-8">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FF4D0D]/10 text-[#FF4D0D] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Step 2 of 2: Scheme Match Setup</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-[#181818]">
            Complete Your Profile
          </h2>
          <p className="text-xs text-[#666666] leading-relaxed">
            Hi {user?.name || 'Citizen'}, set your profile details once so CivicSense AI can automatically filter 1000+ government schemes and calculate your exact eligibility.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="text-xs font-bold text-[#181818] block mb-1">Age (Years)</label>
              <input
                type="number"
                min="18"
                max="100"
                value={age}
                onChange={e => setAge(parseInt(e.target.value) || 18)}
                className="w-full px-3.5 py-2.5 rounded-[12px] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#FF4D0D]"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#181818] block mb-1">Occupation</label>
              <select
                value={occupation}
                onChange={e => setOccupation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[12px] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#FF4D0D] bg-white"
              >
                <option value="Farmer">Farmer / Agriculture</option>
                <option value="Small Business Owner">Small Business Owner / Artisan</option>
                <option value="Unemployed Worker">Unemployed Worker</option>
                <option value="Student">Student / Researcher</option>
                <option value="Salaried Employee">Salaried Employee</option>
                <option value="Self-Employed">Self-Employed Professional</option>
                <option value="Senior Citizen">Senior Citizen</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-[#181818] block mb-1">Annual Income (₹)</label>
              <input
                type="number"
                step="10000"
                value={annualIncome}
                onChange={e => setAnnualIncome(parseInt(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-[12px] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#FF4D0D]"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#181818] block mb-1">Social Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[12px] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#FF4D0D] bg-white"
              >
                <option value="General">General Category</option>
                <option value="OBC">OBC (Other Backward Class)</option>
                <option value="SC">SC (Scheduled Caste)</option>
                <option value="ST">ST (Scheduled Tribe)</option>
                <option value="EWS">EWS (Economically Weaker Section)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-[#181818] block mb-1">State / UT</label>
              <select
                value={state}
                onChange={e => setState(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[12px] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#FF4D0D] bg-white"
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
              <label className="text-xs font-bold text-[#181818] block mb-1">Preferred Language</label>
              <select
                value={preferredLanguage}
                onChange={e => setPreferredLanguage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[12px] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#FF4D0D] bg-white font-medium"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="mr">मराठी (Marathi)</option>
                <option value="gu">ગુજરાતી (Gujarati)</option>
                <option value="ta">தமிழ் (Tamil)</option>
                <option value="te">తెలుగు (Telugu)</option>
              </select>
            </div>
          </div>

          <div className="bg-[#F5F5F5] rounded-[16px] p-3 text-xs text-[#666666] flex items-center space-x-2.5">
            <Shield className="w-4 h-4 text-[#3DBE64] shrink-0" />
            <span>
              <strong>Zero Privacy Compromise:</strong> We never store Aadhaar numbers, PAN cards, or bank credentials.
            </span>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3.5 px-4 rounded-[12px] bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 text-white font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-xs active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            {saving ? (
              <span>Saving Profile...</span>
            ) : (
              <>
                <span>Save Profile &amp; Go to Schemes Feed</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
