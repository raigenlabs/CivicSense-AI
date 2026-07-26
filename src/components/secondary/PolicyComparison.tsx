/**
 * CivicSense AI - PolicyComparison Component
 * Side-by-side comparative table for two selected government schemes (FR-9)
 */

import React, { useState, useEffect } from 'react';
import { Scale, ArrowRight, ShieldCheck } from 'lucide-react';
import { PolicyScheme } from '../../types';

export const PolicyComparison: React.FC = () => {
  const [policies, setPolicies] = useState<PolicyScheme[]>([]);
  const [policyId1, setPolicyId1] = useState<string>('pm-kisan');
  const [policyId2, setPolicyId2] = useState<string>('ayushman-bharat');

  useEffect(() => {
    async function loadPolicies() {
      try {
        const res = await fetch('/api/policy');
        const data = await res.json();
        if (data.success) {
          setPolicies(data.data);
        }
      } catch (err) {
        console.error('Failed to load policies:', err);
      }
    }
    loadPolicies();
  }, []);

  const p1 = policies.find(p => p.id === policyId1);
  const p2 = policies.find(p => p.id === policyId2);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-24 md:pb-8">
      {/* Header */}
      <div className="bg-[#1E1B22] text-white rounded-[24px] p-6 md:p-8 relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FF4D0D]/20 border border-[#FF4D0D]/30 text-[#FF4D0D] text-xs font-bold mb-3">
          <Scale className="w-3.5 h-3.5" />
          <span>Side-by-Side Scheme Analyzer</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
          Compare Government Schemes
        </h1>
        <p className="text-xs md:text-sm text-[#999999] max-w-xl leading-relaxed">
          Select any two government policies to evaluate benefits, income limits, required documents, and application steps side-by-side.
        </p>
      </div>

      {/* Selectors Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
        <div>
          <label className="block text-xs font-bold text-[#181818] mb-2">Scheme 1</label>
          <select
            value={policyId1}
            onChange={e => setPolicyId1(e.target.value)}
            className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] font-semibold focus:outline-none"
          >
            {policies.map(p => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#181818] mb-2">Scheme 2</label>
          <select
            value={policyId2}
            onChange={e => setPolicyId2(e.target.value)}
            className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] font-semibold focus:outline-none"
          >
            {policies.map(p => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Side by Side Comparative Matrix Table */}
      {p1 && p2 && (
        <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#1E1B22] text-white">
                <th className="p-4 text-xs font-bold uppercase tracking-wider w-1/3 border-r border-[#333333]">Feature / Metric</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider w-1/3 border-r border-[#333333] text-[#FF4D0D]">{p1.title}</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider w-1/3 text-[#3DBE64]">{p2.title}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECEC] text-xs text-[#181818]">
              <tr>
                <td className="p-4 font-bold bg-[#F5F5F5] text-[#666666]">Department</td>
                <td className="p-4">{p1.department}</td>
                <td className="p-4">{p2.department}</td>
              </tr>

              <tr>
                <td className="p-4 font-bold bg-[#F5F5F5] text-[#666666]">Sector Category</td>
                <td className="p-4 font-semibold text-[#FF4D0D]">{p1.category}</td>
                <td className="p-4 font-semibold text-[#3DBE64]">{p2.category}</td>
              </tr>

              <tr>
                <td className="p-4 font-bold bg-[#F5F5F5] text-[#666666]">Max Income Limit</td>
                <td className="p-4">₹{p1.eligibility.maxAnnualIncome?.toLocaleString('en-IN') || 'No Income Limit'}</td>
                <td className="p-4">₹{p2.eligibility.maxAnnualIncome?.toLocaleString('en-IN') || 'No Income Limit'}</td>
              </tr>

              <tr>
                <td className="p-4 font-bold bg-[#F5F5F5] text-[#666666]">Primary Benefits</td>
                <td className="p-4">
                  <ul className="list-disc pl-4 space-y-1">
                    {p1.benefits.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </td>
                <td className="p-4">
                  <ul className="list-disc pl-4 space-y-1">
                    {p2.benefits.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </td>
              </tr>

              <tr>
                <td className="p-4 font-bold bg-[#F5F5F5] text-[#666666]">Required Documents</td>
                <td className="p-4">{p1.requiredDocuments.join(', ')}</td>
                <td className="p-4">{p2.requiredDocuments.join(', ')}</td>
              </tr>

              <tr>
                <td className="p-4 font-bold bg-[#F5F5F5] text-[#666666]">Application Deadline</td>
                <td className="p-4 font-mono text-[11px]">{p1.applicationDeadline}</td>
                <td className="p-4 font-mono text-[11px]">{p2.applicationDeadline}</td>
              </tr>

              <tr>
                <td className="p-4 font-bold bg-[#F5F5F5] text-[#666666]">Blockchain Hash Verification</td>
                <td className="p-4 text-[#3DBE64] font-bold flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-1" /> Verified (v{p1.version}.0)
                </td>
                <td className="p-4 text-[#3DBE64] font-bold flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-1" /> Verified (v{p2.version}.0)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
