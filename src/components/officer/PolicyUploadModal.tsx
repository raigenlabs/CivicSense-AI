/**
 * CivicSense AI - PolicyUploadModal Component
 * Allows Government Officers and Admins to add or update policy schemes
 * Auto-registers SHA-256 hash on Polygon Smart Contract ledger (FR-18)
 */

import React, { useState } from 'react';
import { X, PlusCircle, ShieldCheck, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export const PolicyUploadModal: React.FC = () => {
  const { showPolicyUploadModal, setShowPolicyUploadModal } = useApp();
  const { token } = useAuth();

  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('Ministry of Agriculture & Farmers Welfare');
  const [category, setCategory] = useState('Agriculture');
  const [shortDesc, setShortDesc] = useState('');
  const [fullText, setFullText] = useState('');
  const [benefits, setBenefits] = useState('Rs. 6,000 per year in 3 direct bank transfers');
  const [maxIncome, setMaxIncome] = useState('200000');
  const [documents, setDocuments] = useState('Aadhaar, Land Ownership Record, Active Bank Account');

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!showPolicyUploadModal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg('');

    try {
      const res = await fetch('/api/policy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          department,
          category,
          shortDescription: shortDesc,
          fullPolicyText: fullText || shortDesc,
          eligibility: {
            maxAnnualIncome: Number(maxIncome),
            allowedOccupations: ['Farmer', 'Agriculture'],
            minAge: 18,
            maxAge: 70,
            allowedStates: ['All']
          },
          benefits: benefits.split(',').map(b => b.trim()),
          requiredDocuments: documents.split(',').map(d => d.trim()),
          applicationSteps: [
            'Visit official state portal or CSC center',
            'Provide identity verification and land records',
            'Submit direct benefit transfer bank mandate'
          ],
          applicationDeadline: '2026-12-31'
        })
      });

      const data = await res.json();
      if (data.success) {
        setSuccessMsg(`Policy "${data.data.title}" saved & SHA-256 hash registered on Polygon Ledger!`);
        setTimeout(() => {
          setShowPolicyUploadModal(false);
          setSuccessMsg('');
        }, 2000);
      }
    } catch (err) {
      console.error('Failed to submit policy:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-xl bg-[#FFFFFF] rounded-[24px] shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto border border-[#ECECEC] space-y-6 animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between border-b border-[#ECECEC] pb-4">
          <div>
            <div className="inline-flex items-center space-x-1 text-[#FF4D0D] text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Polygon Smart Contract Portal
            </div>
            <h2 className="text-lg font-bold text-[#181818]">Upload / Amend Government Policy</h2>
          </div>
          <button
            onClick={() => setShowPolicyUploadModal(false)}
            className="p-1.5 rounded-full hover:bg-[#F5F5F5] text-[#666666]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {successMsg && (
          <div className="p-3.5 rounded-[12px] bg-[#3DBE64]/10 border border-[#3DBE64]/30 text-[#3DBE64] text-xs font-bold flex items-center">
            <Check className="w-4 h-4 mr-2" /> {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#181818] mb-1">Scheme Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. PM Surya Ghar Muft Bijli Yojana"
              className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1">Department / Ministry</label>
              <input
                type="text"
                value={department}
                onChange={e => setDepartment(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
              >
                <option value="Agriculture">Agriculture</option>
                <option value="Health">Health</option>
                <option value="Business">Business</option>
                <option value="Housing">Housing</option>
                <option value="Education">Education</option>
                <option value="Energy">Energy</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#181818] mb-1">Short Description</label>
            <textarea
              value={shortDesc}
              onChange={e => setShortDesc(e.target.value)}
              rows={2}
              placeholder="Brief summary for feed card..."
              className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#181818] mb-1">Full Official Text (hashed for SHA-256)</label>
            <textarea
              value={fullText}
              onChange={e => setFullText(e.target.value)}
              rows={4}
              placeholder="Full policy clause text to register on Polygon blockchain..."
              className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] font-mono focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1">Max Income Limit (₹)</label>
              <input
                type="number"
                value={maxIncome}
                onChange={e => setMaxIncome(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1">Required Documents (comma separated)</label>
              <input
                type="text"
                value={documents}
                onChange={e => setDocuments(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-transparent focus:border-[#FF4D0D] rounded-[12px] px-3.5 py-2.5 text-xs text-[#181818] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#ECECEC] flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={() => setShowPolicyUploadModal(false)}
              className="px-4 py-2.5 rounded-[12px] bg-[#F5F5F5] hover:bg-[#ECECEC] text-[#181818] font-semibold text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-[12px] bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 text-white font-bold text-xs transition-all shadow-sm flex items-center"
            >
              <ShieldCheck className="w-4 h-4 mr-1.5" />
              {submitting ? 'Registering Hash on Blockchain...' : 'Save & Publish Scheme'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
