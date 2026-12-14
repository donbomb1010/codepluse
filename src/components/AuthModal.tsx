import React, { useState } from 'react';
import { CheckCircle2, KeyRound, LogIn, UserPlus, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { isCloudConfigured, startGoogleOAuth } from '../services/cloudSyncService';
import type { UserProgress } from '../types/curriculum';

interface AuthModalProps {
  guestProgress: UserProgress;
  onMergedProgress: (merged: UserProgress) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ guestProgress, onMergedProgress }) => {
  const { authModalOpen, authModalMode, closeAuthModal, login, register, resetPassword } = useAuth();
  const [overrideMode, setOverrideMode] = useState<'login' | 'signup' | 'forgot' | null>(null);
  const mode = overrideMode ?? authModalMode;

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!authModalOpen) return null;

  const cloudReady = isCloudConfigured();

  const handleClose = () => {
    setOverrideMode(null);
    setError(null);
    setSuccessMsg(null);
    closeAuthModal();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setBusy(true);
    try {
      if (mode === 'forgot') {
        await resetPassword(email, newPassword);
        setSuccessMsg('Password updated! You can now sign in with your new password.');
        setNewPassword('');
        setOverrideMode('login');
      } else if (mode === 'login') {
        await login(email, password, guestProgress, onMergedProgress);
        setOverrideMode(null);
      } else {
        await register(displayName, email, password, guestProgress, onMergedProgress);
        setOverrideMode(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between">
          <div>
            <h2 id="auth-modal-title" className="text-lg font-extrabold text-slate-900 dark:text-white">
              {mode === 'signup'
                ? 'Create Your Learner Account'
                : mode === 'forgot'
                ? 'Reset Account Password'
                : 'Sign In to CodePulse'}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Your guest progress, bookmarks, XP, and notes automatically merge into your account.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close sign in dialog"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => {
              setOverrideMode('signup');
              setError(null);
              setSuccessMsg(null);
            }}
            className={`rounded-lg py-1.5 text-xs font-bold transition cursor-pointer ${
              mode === 'signup'
                ? 'bg-white text-sky-700 shadow-2xs dark:bg-slate-900 dark:text-sky-300'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => {
              setOverrideMode('login');
              setError(null);
              setSuccessMsg(null);
            }}
            className={`rounded-lg py-1.5 text-xs font-bold transition cursor-pointer ${
              mode === 'login' || mode === 'forgot'
                ? 'bg-white text-sky-700 shadow-2xs dark:bg-slate-900 dark:text-sky-300'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Login
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                Full Name (shown on certificates)
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Priya Patel"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          {mode === 'forgot' ? (
            <div>
              <label htmlFor="auth-newpw" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                New Password
              </label>
              <input
                id="auth-newpw"
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="auth-pass" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setOverrideMode('forgot')}
                    className="text-[11px] font-semibold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <input
                id="auth-pass"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {successMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-60 cursor-pointer"
          >
            {mode === 'signup' ? (
              <UserPlus className="h-4 w-4" />
            ) : mode === 'forgot' ? (
              <KeyRound className="h-4 w-4" />
            ) : (
              <LogIn className="h-4 w-4" />
            )}
            {busy
              ? 'Please wait...'
              : mode === 'signup'
              ? 'Create Account'
              : mode === 'forgot'
              ? 'Update Password'
              : 'Login'}
          </button>
        </form>

        {cloudReady ? (
          <button
            type="button"
            onClick={() => startGoogleOAuth()}
            className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            Continue with Google
          </button>
        ) : (
          <p className="mt-3 text-center text-[11px] text-slate-500 dark:text-slate-400">
            Accounts save progress locally per user now; connect Supabase env keys for multi-device cloud &amp; Google login.
          </p>
        )}
      </div>
    </div>
  );
};
