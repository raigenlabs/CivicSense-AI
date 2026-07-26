/**
 * CivicSense AI - ScenarioSimulator Component
 * Lets citizen hypothetically adjust income, occupation, age, state and watch scheme eligibility recompute live (FR-13)
 */

import React, { useState, useEffect } from 'react';
import { Sliders, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';
import { EligibilityResult } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { INDIAN_STATES, INDIAN_UNION_TERRITORIES } from '../../constants/states';

export const ScenarioSimulator: React.FC = () => {
  const { user } = useAuth();

  const [hypoIncome, setHypoIncome] = useState<number>(user?.annualIncome || 180000);
  const [hypoAge, setHypoAge] = useState<number>(user?.age || 34);
  const [hypoOccupation, setHypoOccupation] = useState<string>(user?.occupation || 'Farmer');
  const [hypoState, setHypoState] = useState<string>(user?.state || 'Maharashtra');

  const [simResults, setSimResults] = useState<EligibilityResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Recompute live on slider changes
  useEffect(() => {
    async function runSimulation() {
      setLoading(true);
      try {
        const res = await fetch('/api/eligibility/simulate-scenario', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            hypotheticalProfile: {
              name: 'Hypothetical Profile',
              annualIncome: hypoIncome,
              age: hypoAge,
              occupation: hypoOccupation,
              state: hypoState
            }
          })
        });
        const data = await res.json();
        if (data.success) {
          setSimResults(data.data);
        }
      } catch (err) {
        console.error('Simulation error:', err);
      } finally {
        setLoading(false);
      }
    }

    const timer = setTimeout(() => {
      runSimulation();
    }, 200);

    return () => clearTimeout(timer);
  }, [hypoIncome, hypoAge, hypoOccupation, hypoState]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-24 md:pb-8">
      {/* Header */}
      <div className="bg-[#1E1B22] text-white rounded-[24px] p-6 md:p-8 relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FF4D0D]/20 border border-[#FF4D0D]/30 text-[#FF4D0D] text-xs font-bold mb-3">
          <Sliders className="w-3.5 h-3.5" />
          <span>Interactive Policy Scenario Simulator</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
          What-If Scenario Simulator
        </h1>
        <p className="text-xs md:text-sm text-[#999999] max-w-xl leading-relaxed">
          Test hypothetical changes in income, age, occupation, or state to discover how your policy eligibility scores dynamically adjust in real time.
        </p>
      </div>

      {/* Simulator Controls Card */}
      <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] space-y-6">
        <h2 className="text-base font-bold text-[#181818]">Hypothetical Citizen Parameters</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Income Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-[#181818]">Annual Household Income</label>
              <span className="text-xs font-bold text-[#FF4D0D]">₹{hypoIncome.toLocaleString('en-IN')} / yr</span>
            </div>
            <input
              type="range"
              min="50000"
              max="1500000"
              step="25000"
              value={hypoIncome}
              onChange={e => setHypoIncome(Number(e.target.value))}
              className="w-full accent-[#FF4D0D] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#999999] mt-1">
              <span>₹50,000</span>
              <span>₹5 Lakh</span>
              <span>₹15 Lakh</span>
            </div>
          </div>

          {/* Age Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-[#181818]">Age</label>
              <span className="text-xs font-bold text-[#FF4D0D]">{hypoAge} years</span>
            </div>
            <input
              type="range"
              min="14"
              max="80"
              value={hypoAge}
              onChange={e => setHypoAge(Number(e.target.value))}
              className="w-full accent-[#FF4D0D] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#999999] mt-1">
              <span>14 yrs</span>
              <span>45 yrs</span>
              <span>80 yrs</span>
            </div>
          </div>

          {/* Occupation Select */}
          <div>
            <label className="block text-xs font-bold text-[#181818] mb-2">Occupation</label>
            <select
              value={hypoOccupation}
              onChange={e => setHypoOccupation(e.target.value)}
              className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
            >
              <option value="Farmer">Farmer / Agriculture</option>
              <option value="Student">Student (Class 8-12 / Univ)</option>
              <option value="Entrepreneur">Micro Business Entrepreneur</option>
              <option value="Startup Founder">Startup Founder</option>
              <option value="Laborer">Unorganized Sector Laborer</option>
              <option value="Salaried">Salaried Employee</option>
            </select>
          </div>

          {/* State Select */}
          <div>
            <label className="block text-xs font-bold text-[#181818] mb-2">State / Region</label>
            <select
              value={hypoState}
              onChange={e => setHypoState(e.target.value)}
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
        </div>

        <button
          onClick={() => {
            setHypoIncome(user?.annualIncome || 180000);
            setHypoAge(user?.age || 34);
            setHypoOccupation(user?.occupation || 'Farmer');
            setHypoState(user?.state || 'Maharashtra');
          }}
          className="text-xs font-semibold text-[#666666] hover:text-[#FF4D0D] flex items-center"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Reset to Actual Profile Attributes
        </button>
      </div>

      {/* Simulated Live Results Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-sm font-bold text-[#181818] uppercase tracking-wider">
            Simulated Scheme Eligibility Scores ({simResults.length})
          </h2>
          {loading && <span className="text-xs text-[#FF4D0D] animate-pulse">Recomputing live...</span>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {simResults.map(res => (
            <div
              key={res.policyId}
              className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[20px] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.05)] space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#181818] line-clamp-1">{res.policyTitle}</h3>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  res.score >= 80 ? 'bg-[#3DBE64]/10 text-[#3DBE64]' : 'bg-[#FF4D0D]/10 text-[#FF4D0D]'
                }`}>
                  {res.score}/100 Score
                </span>
              </div>

              {res.matchingFactors.length > 0 && (
                <p className="text-[11px] text-[#3DBE64] font-medium">✓ {res.matchingFactors[0]}</p>
              )}

              {res.missingRequirements.length > 0 && (
                <p className="text-[11px] text-[#FF4D0D] font-medium">⚠️ {res.missingRequirements[0]}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
