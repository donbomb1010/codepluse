import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Bookmark,
  CheckCircle2,
  Download,
  FileText,
  Flame,
  LogOut,
  RefreshCw,
  Share2,
  Shield,
  Sparkles,
  Trophy,
  User
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getAllLessonsInTrack } from '../data/tracks';
import type { CertificateRecord, ConceptLesson, Track, UserProgress } from '../types/curriculum';
import { computeEarnedBadges } from '../utils/badges';
import { useDocumentMeta } from '../utils/seo';
import { LanguageLogo } from './LanguageLogo';

interface DashboardPageProps {
  tracks: Track[];
  progress: UserProgress;
  onIssueCertificate: (record: CertificateRecord) => void;
  onResetProgress?: () => void;
}

function downloadSvgCertificate(record: CertificateRecord) {
  const safeName = record.userName.replace(/[<>&"]/g, '');
  const safeTrack = record.trackName.replace(/[<>&"]/g, '');
  const dateStr = new Date(record.issuedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="820" viewBox="0 0 1200 820">
  <rect width="1200" height="820" fill="#f8fafc"/>
  <rect x="36" y="36" width="1128" height="748" rx="28" fill="#ffffff" stroke="#0284c7" stroke-width="6"/>
  <rect x="56" y="56" width="1088" height="708" rx="20" fill="none" stroke="#bae6fd" stroke-width="2"/>
  <text x="600" y="145" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="800" fill="#0284c7" letter-spacing="4">CODEPULSE CERTIFICATE OF COMPLETION</text>
  <text x="600" y="235" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="20" fill="#475569">This certifies that</text>
  <text x="600" y="315" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="52" font-weight="800" fill="#0f172a">${safeName}</text>
  <text x="600" y="390" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="20" fill="#475569">has successfully completed all topics in the track</text>
  <text x="600" y="465" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="38" font-weight="800" fill="#0284c7">${safeTrack}</text>
  <text x="220" y="655" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="700" fill="#334155">Issued: ${dateStr}</text>
  <text x="980" y="655" text-anchor="end" font-family="monospace" font-size="16" font-weight="700" fill="#334155">ID: ${record.id}</text>
</svg>`;

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `codepulse-certificate-${record.trackId}.svg`;
  a.click();
  URL.revokeObjectURL(url);
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  tracks,
  progress,
  onIssueCertificate,
  onResetProgress
}) => {
  const { user, openAuthModal, updateName, logout } = useAuth();
  const [certNameInput, setCertNameInput] = useState(user?.displayName || '');
  const [profileNameInput, setProfileNameInput] = useState(user?.displayName || '');
  const [profileSavedToast, setProfileSavedToast] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [nowMs] = useState(() => Date.now());

  useDocumentMeta({
    title: 'Learner Dashboard — Progress, Review Queue & Certificates',
    description:
      'Track your completed topics, daily streak, XP, Spaced Repetition Review Due queue, bookmarks, notes, and certificates.',
    path: '/dashboard'
  });

  const allLessonPairs = useMemo(() => {
    const items: Array<{ track: Track; lesson: ConceptLesson }> = [];
    for (const track of tracks) {
      for (const lesson of getAllLessonsInTrack(track)) {
        items.push({ track, lesson });
      }
    }
    return items;
  }, [tracks]);

  const completedList = useMemo(
    () =>
      allLessonPairs.filter(
        ({ lesson }) =>
          Boolean(progress.completedLessons[lesson.id]) || (progress.repsByLesson[lesson.id] || 0) >= 3
      ),
    [allLessonPairs, progress]
  );

  const bookmarkedList = useMemo(
    () => allLessonPairs.filter(({ lesson }) => Boolean(progress.bookmarks[lesson.id])),
    [allLessonPairs, progress.bookmarks]
  );

  const notedList = useMemo(
    () =>
      allLessonPairs.filter(
        ({ lesson }) => (progress.notesByLesson[lesson.id] || '').trim().length > 0
      ),
    [allLessonPairs, progress.notesByLesson]
  );

  // Spaced-Repetition Queue: topics with 1 or 2 reps waiting for Rep 2 / Rep 3
  const reviewDueQueue = useMemo(() => {
    return allLessonPairs
      .map(({ track, lesson }) => {
        const reps = progress.repsByLesson[lesson.id] || 0;
        if (reps < 1 || reps >= 3) return null;
        const lastIso = progress.lastPracticedAtByLesson?.[lesson.id];
        const elapsedHours = lastIso ? (nowMs - new Date(lastIso).getTime()) / (1000 * 60 * 60) : 24;
        const targetRep = reps + 1;
        const recommendedWaitHours = reps === 1 ? 12 : 48;
        const isDue = elapsedHours >= recommendedWaitHours || !lastIso;
        return { track, lesson, reps, targetRep, isDue };
      })
      .filter(Boolean) as Array<{
      track: Track;
      lesson: ConceptLesson;
      reps: number;
      targetRep: number;
      isDue: boolean;
    }>;
  }, [allLessonPairs, progress.repsByLesson, progress.lastPracticedAtByLesson, nowMs]);

  const completedTracks = useMemo(() => {
    return tracks.filter((track) => {
      const lessons = getAllLessonsInTrack(track);
      if (lessons.length === 0) return false;
      return lessons.every(
        (l) => Boolean(progress.completedLessons[l.id]) || (progress.repsByLesson[l.id] || 0) >= 3
      );
    });
  }, [tracks, progress]);

  const badges = useMemo(
    () => computeEarnedBadges(progress, completedList.length),
    [progress, completedList.length]
  );

  const level = Math.floor(progress.xp / 200) + 1;
  const xpIntoLevel = progress.xp % 200;
  const levelPct = Math.round((xpIntoLevel / 200) * 100);

  const activityDates = useMemo(() => {
    const activeSet = new Set(
      (progress.history || []).map((item) => new Date(item.visitedAt).toISOString().slice(0, 10))
    );
    const days: Array<{ label: string; iso: string; active: boolean }> = [];
    for (let offset = 13; offset >= 0; offset--) {
      const d = new Date(nowMs - offset * 24 * 60 * 60 * 1000);
      const iso = d.toISOString().slice(0, 10);
      days.push({
        iso,
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        active: activeSet.has(iso)
      });
    }
    return days;
  }, [progress.history, nowMs]);

  const handleClaimCertificate = (track: Track) => {
    const name = (certNameInput || user?.displayName || 'CodePulse Learner').trim();
    const record: CertificateRecord = {
      id: `CP-${track.id.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
      trackId: track.id,
      trackName: track.courseTitle || track.name,
      userName: name,
      issuedAt: new Date().toISOString()
    };
    onIssueCertificate(record);
    downloadSvgCertificate(record);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      {/* Top Account & Summary Banner */}
      <section className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-600 text-white">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {user ? `Welcome back, ${user.displayName}` : 'Guest Learner Dashboard'}
            </h1>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {user
                ? `${user.email} • Progress automatically synced`
                : 'Your progress is saved in this browser. Sign in or create an account to save your profile and certificates.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {user ? (
            <>
              <Link
                to={`/u/${user.username}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300"
              >
                <Share2 className="h-3.5 w-3.5" />
                Public Profile
              </Link>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
            >
              Sign Up / Login
            </button>
          )}
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
            <Flame className="h-4 w-4 text-amber-500" />
            Daily Streak
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {progress.streakDays || 0} days
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-sky-600" />
              Level {level} &bull; Total XP
            </span>
            <span className="text-[11px] text-sky-600 dark:text-sky-400">
              {xpIntoLevel}/200 to Lv.{level + 1}
            </span>
          </div>
          <div className="mt-2 text-2xl font-extrabold text-sky-600 dark:text-sky-400">
            {progress.xp} XP
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-600 transition-all"
              style={{ width: `${levelPct}%` }}
            />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Completed Topics
          </div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {completedList.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
            <Trophy className="h-4 w-4 text-amber-500" />
            Practice Reps Logged
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {progress.totalReps}
          </div>
        </div>
      </section>

      {/* Spaced-Repetition Review Due Queue */}
      <section className="rounded-2xl border border-sky-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-sky-600" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Spaced-Repetition Review Queue ({reviewDueQueue.length})
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Topics at Rep 1 or Rep 2 scheduled for mastery recall
          </span>
        </div>

        {reviewDueQueue.length === 0 ? (
          <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
            No pending Rep 2 / Rep 3 reviews right now. Practice any topic in Ghost-Code Mode to schedule
            your follow-up mastery reps.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {reviewDueQueue.slice(0, 6).map(({ track, lesson, reps, targetRep, isDue }) => (
              <Link
                key={lesson.id}
                to={`/tracks/${track.id}/${lesson.id}`}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800/60"
              >
                <LanguageLogo trackId={track.id} className="h-9 w-9 shrink-0 p-1" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-sky-700 dark:text-sky-400">
                      {track.shortName} &bull; Rep {targetRep} Next
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        isDue
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {isDue ? 'Review Due' : `${reps}/3 reps`}
                    </span>
                  </div>
                  <div className="mt-1 truncate text-xs font-bold text-slate-900 dark:text-white">
                    {lesson.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Badges & Achievements */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-sky-600" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Badges &amp; Achievements
          </h2>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`rounded-xl border p-4 ${
                b.unlocked
                  ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30'
                  : 'border-slate-200 bg-slate-50/70 opacity-70 dark:border-slate-700 dark:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-900 dark:text-white">{b.title}</span>
                <span className={b.unlocked ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500'}>
                  {b.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{b.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certificates */}
      <section
        id="certificates"
        className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-sky-600" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Track Completion Certificates ({completedTracks.length})
            </h2>
          </div>
          <input
            type="text"
            value={certNameInput}
            onChange={(e) => setCertNameInput(e.target.value)}
            placeholder="Name printed on certificate"
            aria-label="Full name for certificate"
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        {completedTracks.length === 0 ? (
          <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
            Complete all topics in any track to generate your downloadable SVG certificate with a unique
            verification ID.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {completedTracks.map((track) => {
              const issued = progress.certificatesByTrack?.[track.id];
              return (
                <div
                  key={track.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-800 dark:bg-emerald-950/30"
                >
                  <div>
                    <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      100% Completed
                    </div>
                    <h3 className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
                      {track.courseTitle || track.name}
                    </h3>
                    {issued && (
                      <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                        Verification ID: {issued.id}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        issued ? downloadSvgCertificate(issued) : handleClaimCertificate(track)
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {issued ? 'Download Certificate (SVG)' : 'Generate & Download Certificate'}
                    </button>
                    {issued && (
                      <Link
                        to={`/verify/${issued.id}`}
                        className="inline-flex items-center justify-center rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300"
                      >
                        Verify ID
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 14-Day Activity Calendar Strip */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <Flame className="h-4 w-4 text-amber-500" />
            14-Day Practice Consistency
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Green squares mark days with completed reps or quizzes
          </span>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-2 sm:grid-cols-14">
          {activityDates.map((d) => (
            <div
              key={d.iso}
              title={`${d.label}: ${d.active ? 'Practiced' : 'No activity logged'}`}
              className={`flex flex-col items-center justify-center rounded-lg border py-2 text-[10px] font-bold ${
                d.active
                  ? 'border-emerald-300 bg-emerald-500 text-white dark:border-emerald-700'
                  : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400'
              }`}
            >
              <span>{d.label.split(' ')[1]}</span>
              <span className="text-[9px] font-medium opacity-80">{d.label.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Bookmarks & Notes */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section
          id="bookmarks"
          className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <Bookmark className="h-4 w-4 text-amber-500" />
            Bookmarked Topics ({bookmarkedList.length})
          </div>
          {bookmarkedList.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">No bookmarks saved yet.</p>
          ) : (
            <div className="mt-3 space-y-2">
              {bookmarkedList.map(({ track, lesson }) => (
                <Link
                  key={lesson.id}
                  to={`/tracks/${track.id}/${lesson.id}`}
                  className="block rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                >
                  <span className="text-sky-600 dark:text-sky-400">{track.shortName}:</span>{' '}
                  {lesson.title}
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <FileText className="h-4 w-4 text-sky-600" />
            Saved Study Notes ({notedList.length})
          </div>
          {notedList.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Your lesson notes will appear here.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {notedList.map(({ track, lesson }) => (
                <Link
                  key={lesson.id}
                  to={`/tracks/${track.id}/${lesson.id}`}
                  className="block rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800/60"
                >
                  <div className="font-bold text-slate-900 dark:text-white">
                    {track.shortName} &bull; {lesson.title}
                  </div>
                  <div className="mt-1 line-clamp-2 text-slate-600 dark:text-slate-300">
                    {progress.notesByLesson[lesson.id]}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Account Settings */}
      <section
        id="settings"
        className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
          Profile &amp; Account Settings
        </h2>
        {user ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!profileNameInput.trim()) return;
              updateName(profileNameInput.trim());
              setCertNameInput(profileNameInput.trim());
              setProfileSavedToast(true);
              setTimeout(() => setProfileSavedToast(false), 2500);
            }}
            className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end"
          >
            <div className="flex-1">
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Display Name (shown on profile, Q&amp;A, and certificates)
              </label>
              <input
                type="text"
                value={profileNameInput}
                onChange={(e) => setProfileNameInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
            >
              Save Display Name
            </button>
            {profileSavedToast && (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Saved!
              </span>
            )}
          </form>
        ) : (
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
            Sign in to customize your public display name, claim your leaderboard handle, and sync
            your profile across sessions.
          </p>
        )}

        {onResetProgress && progress.totalReps > 0 && (
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            {!confirmResetOpen ? (
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300 cursor-pointer"
              >
                Reset Local Browser Progress
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                  Clear local reps, XP, bookmarks, and notes on this browser?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmResetOpen(false);
                  }}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(false)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
