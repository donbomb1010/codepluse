import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Medal, Sparkles, Trophy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getAllLocalLeaderboardProfiles, isCloudConfigured } from '../services/cloudSyncService';
import type { UserProgress } from '../types/curriculum';
import { useDocumentMeta } from '../utils/seo';

interface LeaderboardPageProps {
  progress: UserProgress;
}

export const LeaderboardPage: React.FC<LeaderboardPageProps> = ({ progress }) => {
  const { user, openAuthModal } = useAuth();

  useDocumentMeta({
    title: 'Leaderboard & XP Rankings',
    description: 'Track XP points, streaks, and completed programming topics on CodePulse.',
    path: '/leaderboard'
  });

  const savedProfiles = getAllLocalLeaderboardProfiles();
  const completedCount = new Set([
    ...Object.entries(progress.completedLessons).filter(([, d]) => d).map(([id]) => id),
    ...Object.entries(progress.repsByLesson).filter(([, r]) => r >= 3).map(([id]) => id)
  ]).size;

  const entries = user
    ? savedProfiles
    : [
        {
          username: 'you',
          displayName: 'You (Guest Learner)',
          xp: progress.xp,
          streakDays: progress.streakDays || 0,
          completedCount
        },
        ...savedProfiles
      ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300">
            <Trophy className="h-3.5 w-3.5" />
            XP &amp; Streak Leaderboard
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Learner Standings
          </h1>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {isCloudConfigured()
              ? 'Real learner XP earned from Ghost-Code reps and topic quizzes.'
              : 'Showing authentic local account standings on this browser (no fake bot scores). Connect Supabase for global multi-device rankings.'}
          </p>
        </div>

        {!user && (
          <button
            type="button"
            onClick={() => openAuthModal('signup')}
            className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            Sign In to Claim Handle
          </button>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-12 border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
          <div className="col-span-2">Rank</div>
          <div className="col-span-5">Learner</div>
          <div className="col-span-2 text-right">Streak</div>
          <div className="col-span-3 text-right">XP</div>
        </div>

        {entries.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Complete a practice rep or quiz to appear on the leaderboard!
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {entries.map((row, idx) => (
              <div key={`${row.username}-${idx}`} className="grid grid-cols-12 items-center px-4 py-3 text-xs">
                <div className="col-span-2 flex items-center gap-1.5 font-extrabold text-slate-800 dark:text-slate-200">
                  <Medal className={`h-4 w-4 ${idx === 0 ? 'text-amber-500' : 'text-slate-400'}`} />
                  #{idx + 1}
                </div>
                <div className="col-span-5 min-w-0">
                  {row.username !== 'you' ? (
                    <Link
                      to={`/u/${row.username}`}
                      className="truncate font-bold text-slate-900 hover:text-sky-600 dark:text-white"
                    >
                      {row.displayName}
                    </Link>
                  ) : (
                    <span className="font-bold text-sky-700 dark:text-sky-400">{row.displayName}</span>
                  )}
                  <div className="text-[11px] text-slate-500">{row.completedCount} topics done</div>
                </div>
                <div className="col-span-2 flex items-center justify-end gap-1 font-semibold text-amber-600 dark:text-amber-400">
                  <Flame className="h-3.5 w-3.5" />
                  {row.streakDays}d
                </div>
                <div className="col-span-3 flex items-center justify-end gap-1 font-extrabold text-sky-600 dark:text-sky-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  {row.xp} XP
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
