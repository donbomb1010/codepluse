import { DEFAULT_PROGRESS, mergeUserProgress } from '../hooks/useProgress';
import type { UserProgress } from '../types/curriculum';

export interface AuthUser {
  id: string;
  username: string;
  displayName: string;
  email: string;
  createdAt: string;
  provider: 'local' | 'supabase';
}

interface StoredLocalAccount {
  id: string;
  username: string;
  displayName: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  progress: UserProgress;
}

const ACCOUNTS_KEY = 'codepulse_accounts_v1';
const SESSION_KEY = 'codepulse_session_v1';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '';
const SUPABASE_ANON_KEY =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || '';

export function isCloudConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

async function sha256(text: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(unescape(encodeURIComponent(text)));
}

function readLocalAccounts(): Record<string, StoredLocalAccount> {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredLocalAccount>) : {};
  } catch {
    return {};
  }
}

function writeLocalAccounts(map: Record<string, StoredLocalAccount>) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function slugUsername(name: string, email: string): string {
  const base = (name || email.split('@')[0] || 'learner')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || 'learner';
}

export function getSavedAuthSession(): AuthUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export async function signUpAccount(params: {
  displayName: string;
  email: string;
  password: string;
  guestProgress: UserProgress;
}): Promise<{ user: AuthUser; mergedProgress: UserProgress }> {
  const email = params.email.trim().toLowerCase();
  if (!email || !params.password || params.password.length < 6) {
    throw new Error('Please enter a valid email and a password of at least 6 characters.');
  }

  if (isCloudConfigured()) {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        password: params.password,
        data: { display_name: params.displayName.trim() || email.split('@')[0] }
      })
    });
    const data = (await res.json()) as {
      user?: { id: string; email?: string; user_metadata?: { display_name?: string } };
      msg?: string;
      error_description?: string;
    };
    if (!res.ok || !data.user) {
      throw new Error(data.error_description || data.msg || 'Cloud sign up failed.');
    }
  }

  const accounts = readLocalAccounts();
  if (accounts[email]) {
    throw new Error('An account with this email already exists. Please sign in instead.');
  }

  const passwordHash = await sha256(params.password);
  const displayName = params.displayName.trim() || email.split('@')[0];
  const username = slugUsername(displayName, email);
  const id = `usr_${Date.now().toString(36)}`;
  const createdAt = new Date().toISOString();
  const mergedProgress = mergeUserProgress(DEFAULT_PROGRESS, params.guestProgress);

  accounts[email] = {
    id,
    username,
    displayName,
    email,
    passwordHash,
    createdAt,
    progress: mergedProgress
  };
  writeLocalAccounts(accounts);

  const user: AuthUser = {
    id,
    username,
    displayName,
    email,
    createdAt,
    provider: isCloudConfigured() ? 'supabase' : 'local'
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return { user, mergedProgress };
}

export async function signInAccount(params: {
  email: string;
  password: string;
  guestProgress: UserProgress;
}): Promise<{ user: AuthUser; mergedProgress: UserProgress }> {
  const email = params.email.trim().toLowerCase();
  const accounts = readLocalAccounts();
  const existing = accounts[email];

  if (!existing) {
    throw new Error('No account found for that email. Please create an account first.');
  }

  const passwordHash = await sha256(params.password);
  if (existing.passwordHash !== passwordHash) {
    throw new Error('Incorrect password. Please try again.');
  }

  const mergedProgress = mergeUserProgress(existing.progress || DEFAULT_PROGRESS, params.guestProgress);
  accounts[email] = { ...existing, progress: mergedProgress };
  writeLocalAccounts(accounts);

  const user: AuthUser = {
    id: existing.id,
    username: existing.username,
    displayName: existing.displayName,
    email: existing.email,
    createdAt: existing.createdAt,
    provider: existing.id.startsWith('sup_') ? 'supabase' : 'local'
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return { user, mergedProgress };
}

export function startGoogleOAuth() {
  if (!isCloudConfigured()) {
    return false;
  }
  const redirect = encodeURIComponent(window.location.origin + '/dashboard');
  window.location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${redirect}`;
  return true;
}

export function signOutAccount() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}

export async function resetLocalPassword(emailRaw: string, newPassword: string): Promise<void> {
  const email = emailRaw.trim().toLowerCase();
  if (!newPassword || newPassword.length < 6) {
    throw new Error('New password must be at least 6 characters.');
  }
  const accounts = readLocalAccounts();
  const existing = accounts[email];
  if (!existing) {
    throw new Error('No registered account exists for that email.');
  }
  const passwordHash = await sha256(newPassword);
  accounts[email] = { ...existing, passwordHash };
  writeLocalAccounts(accounts);
}

export function updateProfileDisplayName(user: AuthUser, displayName: string): AuthUser {
  const clean = displayName.trim() || user.displayName;
  const accounts = readLocalAccounts();
  const existing = accounts[user.email];
  if (existing) {
    accounts[user.email] = { ...existing, displayName: clean };
    writeLocalAccounts(accounts);
  }
  const updated: AuthUser = { ...user, displayName: clean };
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function syncAccountProgress(user: AuthUser | null, progress: UserProgress) {
  if (!user) return;
  const accounts = readLocalAccounts();
  const existing = accounts[user.email];
  if (!existing) return;
  accounts[user.email] = { ...existing, progress };
  writeLocalAccounts(accounts);
}

export function getPublicProfileByUsername(username: string): {
  displayName: string;
  username: string;
  progress: UserProgress;
  joinedAt: string;
} | null {
  const accounts = readLocalAccounts();
  const match = Object.values(accounts).find(
    (a) => a.username.toLowerCase() === username.toLowerCase()
  );
  if (!match) return null;
  return {
    displayName: match.displayName,
    username: match.username,
    progress: match.progress,
    joinedAt: match.createdAt
  };
}

export function getAllLocalLeaderboardProfiles(): Array<{
  username: string;
  displayName: string;
  xp: number;
  streakDays: number;
  completedCount: number;
}> {
  const accounts = readLocalAccounts();
  return Object.values(accounts)
    .map((acc) => {
      const completedCount = new Set([
        ...Object.entries(acc.progress.completedLessons || {})
          .filter(([, done]) => done)
          .map(([id]) => id),
        ...Object.entries(acc.progress.repsByLesson || {})
          .filter(([, r]) => r >= 3)
          .map(([id]) => id)
      ]).size;

      return {
        username: acc.username,
        displayName: acc.displayName,
        xp: acc.progress.xp || 0,
        streakDays: acc.progress.streakDays || 0,
        completedCount
      };
    })
    .sort((a, b) => b.xp - a.xp);
}
