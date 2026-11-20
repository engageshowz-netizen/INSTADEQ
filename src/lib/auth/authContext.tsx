'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types/user';
import { getSupabaseBrowserClient, isSupabaseConfigured } from '../supabase/client';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isConfigured: boolean;
  hasDismissedOnboarding: boolean;
  isAuthModalOpen: boolean;
  isConfigModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  openConfigModal: () => void;
  closeConfigModal: () => void;
  dismissOnboarding: () => void;
  resetOnboarding: () => void;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ONBOARDING_DISMISSED_KEY = 'instadeq_onboarding_dismissed';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasDismissedOnboarding, setHasDismissedOnboarding] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState<boolean>(false);

  useEffect(() => {
    // 1. Check onboarding dismissed state in localStorage
    try {
      const dismissed = localStorage.getItem(ONBOARDING_DISMISSED_KEY);
      if (dismissed === 'true') {
        setHasDismissedOnboarding(true);
      }
    } catch {
      // Ignore storage errors
    }

    // 2. Initialize Supabase Auth listener
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    // Fetch initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email,
          fullName: session.user.user_metadata?.full_name || session.user.user_metadata?.name || session.user.email?.split('@')[0],
          avatarUrl: session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture,
          provider: session.user.app_metadata?.provider || 'google',
          createdAt: session.user.created_at,
        });
      }
      setIsLoading(false);
    });

    // Subscribe to auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email,
          fullName: session.user.user_metadata?.full_name || session.user.user_metadata?.name || session.user.email?.split('@')[0],
          avatarUrl: session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture,
          provider: session.user.app_metadata?.provider || 'google',
          createdAt: session.user.created_at,
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const dismissOnboarding = () => {
    setHasDismissedOnboarding(true);
    setIsAuthModalOpen(false);
    try {
      localStorage.setItem(ONBOARDING_DISMISSED_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  const resetOnboarding = () => {
    setHasDismissedOnboarding(false);
    setIsAuthModalOpen(true);
    try {
      localStorage.removeItem(ONBOARDING_DISMISSED_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const signInWithGoogle = async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase || !isSupabaseConfigured) {
      // Open config modal to let developer/user know how to enter Supabase credentials
      setIsConfigModalOpen(true);
      return;
    }

    try {
      const redirectUrl = `${window.location.origin}/auth/callback`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) {
        console.error('Supabase Google OAuth error:', error);
        alert(`Google Sign-In Error: ${error.message}`);
      }
    } catch (err: any) {
      console.error('Sign-in error:', err);
      alert(`Sign in could not be initiated: ${err.message || err}`);
    }
  };

  const signOut = async () => {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isConfigured: isSupabaseConfigured,
        hasDismissedOnboarding,
        isAuthModalOpen,
        isConfigModalOpen,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        openConfigModal: () => setIsConfigModalOpen(true),
        closeConfigModal: () => setIsConfigModalOpen(false),
        dismissOnboarding,
        resetOnboarding,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
