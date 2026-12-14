import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, CheckCircle2, Flame, Sparkles, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getPublicProfileByUsername } from '../services/cloudSyncService';
import type { Track, UserProgress } from '../types/curriculum';
import { computeEarnedBadges } from '../utils/badges';
import { useDocumentMeta } from '../utils/seo';

interface PublicProfilePageProps {
  tracks: Track[];
  currentProgress: UserProgress;
}

export const PublicProfilePage: React.FC<PublicProfilePageProps> = ({
  tracks,
  currentProgress
}) => {
  const { username = '' } = useParams();
  const { user } = useAuth();
  const stored = getPublicProfileByUsername(username);
  const isCurrentUser = user?.username.toLowerCase() === username.toLowerCase();

  const profileData = stored
    ? stored
    : isCurrentUser && user
    ? {
        displayName: user.displayName,
        username: user.username,
        progress: currentProgress,
        joinedAt: user.createdAt
      }
    : null;

  useDocumentMeta({
    title: profileData ? `${profileData.displayName} (@${profileData.username})` : 'Learner Profile',
    description: profileData
      ? `View ${profileData.displayName}'s verified CodePulse XP, streak, badges, and certificates.`
      : 'Public CodePulse learner profile.',
    path: `/u/${username}`
  });

  if (!profileData) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Profile @{username} Not Found
          </h1>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
            No learner profile matches @{username} on this device yet.
          </p>
          <Link
            to="/tracks"
            className="mt-4 inline-block rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Browse Tracks
          </Link>
        </div>
      </div>
    );
  }

  const prog = profileData.progress;
  const completedCount = new Set([
    ...Object.entries(prog.completedLessons).filter(([, d]) => d).map(([id]) => id),
    ...Object.entries(prog.repsByLesson).filter(([, r]) => r >= 3).map(([id]) => id)
  ]).size;
  const badges = computeEarnedBadges(prog, completedCount).filter((b) => b.unlocked);
  const certs = Object.values(prog.certificatesByTrack || {});

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-600 text-white">
            <User className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {profileData.displayName}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              @{profileData.username} &bull; Member since{' '}
              {new Date(profileData.joinedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-sky-600" /> XP
            </div>
            <div className="mt-1 text-lg font-extrabold text-sky-600">{prog.xp} XP</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <Flame className="h-3.5 w-3.5 text-amber-500" /> Streak
            </div>
            <div className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
              {prog.streakDays || 0} days
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Topics Done
            </div>
            <div className="mt-1 text-lg font-extrabold text-emerald-600">{completedCount}</div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
          <Award className="h-4 w-4 text-sky-600" />
          Verified Certificates ({certs.length})
        </h2>
        {certs.length === 0 ? (
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            No track certificates issued yet across {tracks.length} available tracks.
          </p>
        ) : (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {certs.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/30"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">{c.trackName}</div>
                <div className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                  ID: {c.id}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {badges.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            Unlocked Badges ({badges.length})
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {badges.map((b) => (
              <span
                key={b.id}
                className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300"
              >
                {b.title}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
