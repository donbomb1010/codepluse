import React, { createContext, useContext, useState } from 'react';
import {
  getSavedAuthSession,
  resetLocalPassword,
  signInAccount,
  signOutAccount,
  signUpAccount,
  updateProfileDisplayName,
  type AuthUser
} from '../services/cloudSyncService';
import type { UserProgress } from '../types/curriculum';

type AuthModalTab = 'login' | 'signup' | 'forgot';

interface AuthContextValue {
  user: AuthUser | null;
  authModalOpen: boolean;
  authModalMode: AuthModalTab;
  openAuthModal: (mode?: AuthModalTab) => void;
  closeAuthModal: () => void;
  login: (
    email: string,
    password: string,
    guestProgress: UserProgress,
    onMerged: (merged: UserProgress) => void
  ) => Promise<void>;
  register: (
    displayName: string,
    email: string,
    password: string,
    guestProgress: UserProgress,
    onMerged: (merged: UserProgress) => void
  ) => Promise<void>;
  resetPassword: (email: string, newPassword: string) => Promise<void>;
  updateName: (displayName: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => getSavedAuthSession());
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalTab>('signup');

  const openAuthModal = (mode: AuthModalTab = 'signup') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };
  const closeAuthModal = () => setAuthModalOpen(false);

  const login: AuthContextValue['login'] = async (email, password, guestProgress, onMerged) => {
    const res = await signInAccount({ email, password, guestProgress });
    setUser(res.user);
    onMerged(res.mergedProgress);
    setAuthModalOpen(false);
  };

  const register: AuthContextValue['register'] = async (
    displayName,
    email,
    password,
    guestProgress,
    onMerged
  ) => {
    const res = await signUpAccount({ displayName, email, password, guestProgress });
    setUser(res.user);
    onMerged(res.mergedProgress);
    setAuthModalOpen(false);
  };

  const resetPassword = async (email: string, newPassword: string) => {
    await resetLocalPassword(email, newPassword);
  };

  const updateName = (displayName: string) => {
    if (!user) return;
    setUser(updateProfileDisplayName(user, displayName));
  };

  const logout = () => {
    signOutAccount();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        resetPassword,
        updateName,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
