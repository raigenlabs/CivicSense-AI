/**
 * CivicSense AI - Auth Context
 * User session, JWT handling, role switching
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { UserProfile, UserRole } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  loading: boolean;
  needsProfileCompletion: boolean;
  setNeedsProfileCompletion: (needs: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  loginGoogle: (data?: { credential?: string; email?: string; name?: string; picture?: string }) => Promise<{ isNewUser: boolean }>;
  loginGoogleDemo: (role?: UserRole) => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  logout: () => void;
  switchRoleDemo: (role: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('civic_token'));
  const [loading, setLoading] = useState<boolean>(true);
  const [needsProfileCompletion, setNeedsProfileCompletion] = useState<boolean>(false);

  // Sync session with Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const idToken = await fbUser.getIdToken();
          const res = await fetch('/api/auth/firebase-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idToken, name: fbUser.displayName || undefined })
          });
          const data = await res.json();
          if (data.success) {
            setUser(data.data.user);
            setToken(idToken);
            localStorage.setItem('civic_token', idToken);
            if (!data.data.user.age || !data.data.user.occupation || !data.data.user.state) {
              setNeedsProfileCompletion(true);
            }
          } else {
            setToken(null);
            setUser(null);
            localStorage.removeItem('civic_token');
          }
        } catch (err) {
          console.error('Firebase Auth sync error:', err);
        }
      } else {
        // If not logged in via Firebase, check if local token valid
        const localToken = localStorage.getItem('civic_token');
        if (localToken) {
          try {
            const res = await fetch('/api/auth/me', {
              headers: { Authorization: `Bearer ${localToken}` }
            });
            const data = await res.json();
            if (data.success) {
              setUser(data.data);
              setToken(localToken);
            } else {
              setToken(null);
              setUser(null);
              localStorage.removeItem('civic_token');
            }
          } catch {
            setToken(null);
            setUser(null);
            localStorage.removeItem('civic_token');
          }
        } else {
          setUser(null);
          setToken(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const syncFirebaseTokenWithServer = async (idToken: string, extraData?: { name?: string }) => {
    const res = await fetch('/api/auth/firebase-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken, name: extraData?.name })
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Server authentication failed');
    setToken(idToken);
    setUser(data.data.user);
    localStorage.setItem('civic_token', idToken);

    const isNew = Boolean(data.data.isNewUser);
    if (isNew || !data.data.user.age || !data.data.user.occupation) {
      setNeedsProfileCompletion(true);
    }
    return { isNewUser: isNew };
  };

  const login = async (email: string, password: string) => {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await userCred.user.getIdToken();
      await syncFirebaseTokenWithServer(idToken);
    } catch (fbError: any) {
      // Fallback to Express backend auth if Firebase user not registered
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!data.success) throw new Error(fbError.message || data.error);
      setToken(data.data.token);
      setUser(data.data.user);
      localStorage.setItem('civic_token', data.data.token);
      if (!data.data.user.age || !data.data.user.occupation || !data.data.user.state) {
        setNeedsProfileCompletion(true);
      }
    }
  };

  const register = async (data: any) => {
    try {
      const userCred = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const idToken = await userCred.user.getIdToken();
      await syncFirebaseTokenWithServer(idToken, { name: data.name });
    } catch (fbError: any) {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const resData = await res.json();
      if (!resData.success) throw new Error(fbError.message || resData.error);
      setToken(resData.data.token);
      setUser(resData.data.user);
      localStorage.setItem('civic_token', resData.data.token);
      setNeedsProfileCompletion(true);
    }
  };

  const loginGoogle = async (googleData?: { credential?: string; email?: string; name?: string; picture?: string }) => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();
      return await syncFirebaseTokenWithServer(idToken);
    } catch (err: any) {
      console.warn('Firebase Popup sign-in warning/fallback:', err);
      // Fallback to custom endpoint if popup is blocked or interrupted in preview iframe
      const body = googleData || {
        email: `citizen.google@civicsense.in`,
        name: 'Google Citizen',
        picture: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
      };

      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Google authentication failed');

      setToken(data.data.token);
      setUser(data.data.user);
      localStorage.setItem('civic_token', data.data.token);

      const isNew = Boolean(data.data.isNewUser);
      if (isNew || !data.data.user.age || !data.data.user.occupation) {
        setNeedsProfileCompletion(true);
      }
      return { isNewUser: isNew };
    }
  };

  const loginGoogleDemo = async (role: UserRole = 'CITIZEN') => {
    try {
      const res = await fetch('/api/auth/google-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role })
      });
      const data = await res.json();
      if (data.success) {
        setToken(data.data.token);
        setUser(data.data.user);
        localStorage.setItem('civic_token', data.data.token);
      }
    } catch (err) {
      console.error('Google demo login error:', err);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!token) return;
    const res = await fetch('/api/auth/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(updates)
    });
    const data = await res.json();
    if (data.success) {
      setUser(data.data);
      setNeedsProfileCompletion(false);
    } else {
      throw new Error(data.error);
    }
  };

  const logout = () => {
    signOut(auth).catch(() => {});
    setToken(null);
    setUser(null);
    setNeedsProfileCompletion(false);
    localStorage.removeItem('civic_token');
  };

  const switchRoleDemo = async (role: UserRole) => {
    await loginGoogleDemo(role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        needsProfileCompletion,
        setNeedsProfileCompletion,
        login,
        register,
        loginGoogle,
        loginGoogleDemo,
        updateProfile,
        logout,
        switchRoleDemo
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
