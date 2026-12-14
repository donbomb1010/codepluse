import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, Lock, LogOut, ShieldAlert } from 'lucide-react';
import type { AdminCurriculumState } from '../services/curriculumStore';
import type { Track } from '../types/curriculum';
import { useDocumentMeta } from '../utils/seo';
import { AdminPanel } from './AdminPanel';

const ADMIN_TOKEN_KEY = 'codepulse_admin_token';

interface AdminGateProps {
  allTracksIncludingDrafts: Track[];
  onUpdateAdminState: (updater: (prev: AdminCurriculumState) => AdminCurriculumState) => void;
  onResetAdmin: () => void;
  onPreviewLesson: (trackId: string, lessonId: string) => void;
  onBack: () => void;
}

export const AdminGate: React.FC<AdminGateProps> = ({
  allTracksIncludingDrafts,
  onUpdateAdminState,
  onResetAdmin,
  onPreviewLesson,
  onBack
}) => {
  const [status, setStatus] = useState<'checking' | 'locked' | 'unconfigured' | 'authenticated'>('checking');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useDocumentMeta({
    title: 'Admin Login',
    description: 'Restricted curriculum studio for CodePulse administrators.',
    path: '/admin',
    noIndex: true
  });

  useEffect(() => {
    let cancelled = false;
    const token = sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';

    fetch('/api/admin-auth', {
      method: 'GET',
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          configured?: boolean;
          authenticated?: boolean;
        };
        if (cancelled) return;
        if (data.configured === false) {
          setStatus('unconfigured');
          return;
        }
        if (data.authenticated) {
          setStatus('authenticated');
        } else {
          sessionStorage.removeItem(ADMIN_TOKEN_KEY);
          setStatus('locked');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus('locked');
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = (await res.json().catch(() => ({}))) as {
        configured?: boolean;
        authenticated?: boolean;
        token?: string;
        error?: string;
      };

      if (res.status === 503 || data.configured === false) {
        setStatus('unconfigured');
        setErrorMsg(data.error || 'Admin authentication is not configured on the server.');
        return;
      }

      if (!res.ok || !data.authenticated || !data.token) {
        setErrorMsg(data.error || 'Invalid administrator password.');
        return;
      }

      sessionStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      setPassword('');
      setStatus('authenticated');
    } catch {
      setErrorMsg('Unable to reach /api/admin-auth. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    setStatus('locked');
  };

  if (status === 'checking') {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <Lock className="mx-auto h-7 w-7 animate-pulse text-sky-600" />
          <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Verifying administrator session...
          </p>
        </div>
      </div>
    );
  }

  if (status === 'unconfigured') {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-2xl border border-amber-200 bg-white p-7 shadow-xs dark:border-amber-800/60 dark:bg-slate-900">
          <div className="flex items-center gap-3 text-amber-700 dark:text-amber-400">
            <ShieldAlert className="h-6 w-6 shrink-0" />
            <h1 className="text-lg font-extrabold">Admin Studio Is Locked</h1>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Server-side admin authentication is enabled and intentionally refuses access until environment
            variables are configured on the backend. No default or hardcoded password exists in the browser.
          </p>
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
            ADMIN_PASSWORD=your-strong-password
            <br />
            ADMIN_SESSION_SECRET=long-random-secret
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to CodePulse
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'locked') {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Admin Studio Login
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Restricted to authorized CodePulse maintainers
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                Administrator Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter server ADMIN_PASSWORD"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Verifying...' : 'Unlock Admin Studio'}
            </button>
          </form>

          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-600 dark:text-slate-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Learning Hub
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mx-auto flex max-w-7xl items-center justify-end px-4 pt-4 sm:px-6">
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Lock &amp; Sign Out Admin
        </button>
      </div>
      <AdminPanel
        allTracksIncludingDrafts={allTracksIncludingDrafts}
        onUpdateAdminState={onUpdateAdminState}
        onResetAdmin={onResetAdmin}
        onBack={onBack}
        onPreviewLesson={onPreviewLesson}
      />
    </div>
  );
};
