/**
 * civic - AuthScreen Component
 * Single Signup/Login screen with Google OAuth & Email/Password options
 */

import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { CivicLogo } from '../common/CivicLogo';

interface AuthScreenProps {
  onSuccess?: () => void;
  onNavigateHome?: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onSuccess, onNavigateHome }) => {
  const { login, register, loginGoogle } = useAuth();
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      await loginGoogle();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || 'Google sign in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    if (isSignUp && !name) {
      setError('Please enter your full name.');
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        await register({ email, password, name, role: 'CITIZEN' });
      } else {
        await login(email, password);
      }
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col justify-center items-center p-4 sm:p-6 font-sans">
      {/* Header Logo Bar */}
      <div className="mb-6 flex flex-col items-center space-y-1.5 cursor-pointer" onClick={onNavigateHome}>
        <CivicLogo size="lg" />
        <span className="text-xs text-[#666666] font-medium">Government Schemes, Simplified</span>
      </div>

      {/* Main Auth Card */}
      <div className="w-full max-w-md bg-[#FFFFFF] rounded-[24px] p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#ECECEC] space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FF4D0D]/10 text-[#FF4D0D] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Citizen Portal Access</span>
          </div>
          <h2 className="text-2xl font-bold text-[#181818]">
            {isSignUp ? 'Create your Account' : 'Welcome Back'}
          </h2>
          <p className="text-xs text-[#666666]">
            {isSignUp
              ? 'Find government schemes, check eligibility, & verify documents.'
              : 'Sign in to access your saved schemes & AI conversation history.'}
          </p>
        </div>

        {error && (
          <div className="bg-[#FF5C5C]/10 border border-[#FF5C5C]/30 text-[#D32F2F] text-xs p-3 rounded-[12px] font-medium">
            {error}
          </div>
        )}

        {/* Primary CTA: Continue with Google */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full py-3.5 px-4 rounded-[12px] bg-[#FFFFFF] hover:bg-[#F9F9F9] text-[#181818] border border-[#CCCCCC] font-bold text-sm flex items-center justify-center space-x-3 transition-all shadow-xs active:scale-[0.99] disabled:opacity-50 cursor-pointer"
        >
          {/* Google "G" Icon SVG */}
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-[#ECECEC] w-full" />
          <span className="bg-[#FFFFFF] px-3 text-[11px] font-semibold text-[#999999] uppercase tracking-wider relative">
            Or with email
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#181818] block">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#888888] absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="e.g. Rajesh Kumar"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-[12px] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#FF4D0D] transition-colors"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#181818] block">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#888888] absolute left-3.5 top-3.5" />
              <input
                type="email"
                placeholder="citizen@civic.in"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-[12px] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#FF4D0D] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#181818] block">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#888888] absolute left-3.5 top-3.5" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-[12px] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#FF4D0D] transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-[12px] bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 text-white font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-xs active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Toggle Login/Signup */}
        <div className="text-center pt-2 text-xs text-[#666666]">
          {isSignUp ? (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className="font-bold text-[#FF4D0D] hover:underline"
              >
                Sign In
              </button>
            </p>
          ) : (
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className="font-bold text-[#FF4D0D] hover:underline"
              >
                Create Account
              </button>
            </p>
          )}
        </div>

        {/* Privacy Microcopy */}
        <div className="pt-3 border-t border-[#F0F0F0] text-center">
          <p className="text-[11px] text-[#666666] flex items-center justify-center font-medium">
            <ShieldCheck className="w-3.5 h-3.5 mr-1 text-[#3DBE64]" />
            🔒 Privacy First: No Aadhaar, PAN, or bank details are ever requested.
          </p>
        </div>
      </div>

      {/* Back to Home Link */}
      {onNavigateHome && (
        <button
          onClick={onNavigateHome}
          className="mt-6 text-xs text-[#666666] hover:text-[#181818] font-bold hover:underline cursor-pointer"
        >
          ← Back to Homepage
        </button>
      )}
    </div>
  );
};
