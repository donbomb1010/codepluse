import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Code2,
  Compass,
  Cpu,
  Flame,
  FolderGit2,
  HelpCircle,
  Keyboard,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Zap
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { SITE_CONFIG, buildCanonicalUrl } from '../config/site';
import { CATEGORY_LABELS, getAllLessonsInTrack } from '../data/tracks';
import type { Track, UserProgress } from '../types/curriculum';
import { executeUserCode } from '../utils/codeRunner';
import { useDocumentMeta } from '../utils/seo';
import { getCatalogTotals, getTrackMetrics, pluralize } from '../utils/trackStats';
import { LanguageLogo } from './LanguageLogo';

interface HomePageProps {
  tracks: Track[];
  progress: UserProgress;
}

const FEATURED_ORDER = ['dsa', 'python', 'javascript', 'java', 'cpp', 'sql', 'react-web', 'flutter', 'git'];

const HERO_TARGET_CODE = `const nums = [2, 4, 6];\nconst sum = nums.reduce((a, b) => a + b, 0);\nconsole.log('Sum:', sum);`;
const HERO_EXPECTED = `Sum: 12`;

const FAQS = [
  {
    q: 'Are all 68 programming languages and tracks actually usable from day one?',
    a: 'Yes. Every single track features structured modules, beginner-to-advanced lessons, explanations, syntax references, topic MCQs, practice exercises/programs, and at least one hands-on project — with real counts calculated directly from curriculum data.'
  },
  {
    q: 'How does the 3-Rep Mastery system work?',
    a: 'Reps 1 and 2 use guided Ghost-Code typing (with paste disabled) to build real syntax muscle memory while tracking WPM and accuracy. Rep 3 switches to Free-Code Recall where you write from memory and verify PASS/FAIL outputs.'
  },
  {
    q: 'Which languages execute natively in the browser vs remote runner?',
    a: 'JavaScript, TypeScript, SQL (via our built-in browser SQL table engine), HTML/CSS, and interactive Flutter/React Native UI previews execute natively inside your browser. Compiled/server languages perform structural syntax verification cleanly and support remote compilation when configured.'
  },
  {
    q: 'Can I start learning as a guest and sync my account later?',
    a: 'Yes! Your completed lessons, typing reps, quiz scores, bookmarks, streak, XP, and notes save automatically in your browser and merge seamlessly whenever you create an account or sign in.'
  }
];

export const HomePage: React.FC<HomePageProps> = ({ tracks, progress }) => {
  const { user, openAuthModal } = useAuth();
  const totals = useMemo(() => getCatalogTotals(tracks), [tracks]);
  const dsaTrack = useMemo(() => tracks.find((t) => t.id === 'dsa'), [tracks]);
  const dsaMetrics = useMemo(() => (dsaTrack ? getTrackMetrics(dsaTrack) : null), [dsaTrack]);

  // Live Interactive Hero Demo state
  const [heroCode, setHeroCode] = useState(HERO_TARGET_CODE);
  const [heroResult, setHeroResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useDocumentMeta({
    title: 'CodePulse — Master Programming Through Interactive Practice',
    description: `Practice across ${totals.totalTracks} languages, frameworks, databases, and CS subjects (${totals.totalTopics} topics, ${totals.totalMcqs} MCQs, ${totals.totalProjects} projects) with Ghost-Code reps and live previews.`,
    path: '/',
    keywords: 'CodePulse, learn programming online, Data Structures and Algorithms, Python, Java, JavaScript, TypeScript, Flutter, React, SQL, Docker, coding practice',
    jsonLd: [
      {
        '@type': 'WebSite',
        name: SITE_CONFIG.brandName,
        url: buildCanonicalUrl('/'),
        potentialAction: {
          '@type': 'SearchAction',
          target: `${buildCanonicalUrl('/tracks')}?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'EducationalOrganization',
        name: SITE_CONFIG.brandName,
        url: buildCanonicalUrl('/'),
        logo: buildCanonicalUrl('/favicon.svg'),
        sameAs: [SITE_CONFIG.githubUrl]
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  });

  const handleHeroRun = () => {
    const res = executeUserCode(heroCode, HERO_TARGET_CODE, HERO_EXPECTED, 'JavaScript', '');
    setHeroResult({
      ok: res.success && res.passedExpected !== false,
      text: res.error ? res.error : res.output || '(no output)'
    });
  };

  const heroAccuracy = useMemo(() => {
    if (!heroCode.length) return 100;
    let matches = 0;
    const len = Math.min(heroCode.length, HERO_TARGET_CODE.length);
    for (let i = 0; i < len; i++) {
      if (heroCode[i] === HERO_TARGET_CODE[i]) matches++;
    }
    return Math.round((matches / Math.max(1, heroCode.length)) * 100);
  }, [heroCode]);

  const lastVisitedInfo = useMemo(() => {
    if (!progress.lastVisited) return null;
    const track = tracks.find((t) => t.id === progress.lastVisited?.trackId);
    if (!track) return null;
    const lesson = getAllLessonsInTrack(track).find((l) => l.id === progress.lastVisited?.lessonId);
    if (!lesson) return null;
    return { track, lesson };
  }, [tracks, progress.lastVisited]);

  const inProgressTracks = useMemo(() => {
    return tracks
      .map((track) => {
        const lessons = getAllLessonsInTrack(track);
        const completed = lessons.filter(
          (l) => Boolean(progress.completedLessons[l.id]) || (progress.repsByLesson[l.id] || 0) >= 3
        ).length;
        const pct = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;
        return { track, completed, total: lessons.length, pct };
      })
      .filter((item) => item.completed > 0)
      .sort((a, b) => b.pct - a.pct)
      .slice(0, 3);
  }, [tracks, progress]);

  const reviewDueCount = useMemo(
    () => Object.values(progress.repsByLesson).filter((r) => r >= 1 && r < 3).length,
    [progress.repsByLesson]
  );

  const recommendedNext = useMemo(() => {
    const picks = ['dsa', 'python', 'javascript', 'flutter'];
    return picks
      .map((id) => {
        const track = tracks.find((t) => t.id === id);
        if (!track) return null;
        const lessons = getAllLessonsInTrack(track);
        const next =
          lessons.find(
            (l) => !progress.completedLessons[l.id] && (progress.repsByLesson[l.id] || 0) < 3
          ) || lessons[0];
        return next ? { track, lesson: next } : null;
      })
      .filter(Boolean) as Array<{ track: Track; lesson: ReturnType<typeof getAllLessonsInTrack>[number] }>;
  }, [tracks, progress]);

  const featuredTracks = useMemo(() => {
    const map = new Map(tracks.map((t) => [t.id, t]));
    const list: Track[] = [];
    for (const id of FEATURED_ORDER) {
      const found = map.get(id);
      if (found) list.push(found);
    }
    return list.slice(0, 6);
  }, [tracks]);

  const sampleProjects = useMemo(
    () =>
      tracks
        .filter((t) => (t.projects?.length || 0) > 0 && ['dsa', 'python', 'flutter', 'sql'].includes(t.id))
        .flatMap((t) => (t.projects || []).slice(0, 1).map((p) => ({ track: t, project: p })))
        .slice(0, 4),
    [tracks]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-7xl space-y-14 px-4 pb-20 pt-7 sm:px-6"
    >
      {/* Personalized Dashboard Strip when Logged In */}
      {user && (
        <section className="rounded-2xl border border-sky-200 bg-gradient-to-r from-sky-50 via-white to-indigo-50/50 p-5 dark:border-sky-900 dark:from-sky-950/50 dark:via-slate-900 dark:to-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Welcome back, {user.displayName}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                Streak: <strong>{progress.streakDays || 0} days</strong> &bull; Total XP:{' '}
                <strong>{progress.xp}</strong>
                {reviewDueCount > 0 ? ` • ${pluralize(reviewDueCount, 'topic')} ready for spaced recall` : ''}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {lastVisitedInfo && (
                <Link
                  to={`/tracks/${lastVisitedInfo.track.id}/${lastVisitedInfo.lesson.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                >
                  <Play className="h-3.5 w-3.5 fill-white" />
                  Resume: {lastVisitedInfo.lesson.title}
                </Link>
              )}
              {reviewDueCount > 0 && (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Review Due ({reviewDueCount})
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Hero Section with Real Live Interactive Mini IDE Demo */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-sky-50/60 to-indigo-50/40 p-6 shadow-xs sm:p-10 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              All {totals.totalTracks} Tracks Complete &bull; {totals.totalTopics} Topics &bull;{' '}
              {totals.totalMcqs} MCQs
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              Master Every Language Through{' '}
              <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-400">
                Real Interactive Practice
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Structured CS &amp; engineering tracks, 3-rep syntax practice, live browser JS/SQL &amp;
              Flutter previews, hidden-test-case challenges, and verifiable certificates — all in one fast workspace.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={lastVisitedInfo ? `/tracks/${lastVisitedInfo.track.id}/${lastVisitedInfo.lesson.id}` : '/tracks/dsa'}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-sky-700"
              >
                {lastVisitedInfo ? 'Continue Learning' : 'Start Learning Free'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/tracks"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Explore {totals.totalTracks} Tracks
              </Link>
              {dsaTrack && dsaMetrics && (
                <Link
                  to="/tracks/dsa"
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-semibold text-sky-700 transition hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300"
                >
                  DSA ({pluralize(dsaMetrics.topicCount, 'Topic')})
                </Link>
              )}
            </div>

            <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/80">
                <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Tracks</dt>
                <dd className="mt-0.5 text-lg font-extrabold text-slate-900 dark:text-white">{totals.totalTracks}</dd>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/80">
                <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Topics</dt>
                <dd className="mt-0.5 text-lg font-extrabold text-sky-600 dark:text-sky-400">{totals.totalTopics}</dd>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/80">
                <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Quiz MCQs</dt>
                <dd className="mt-0.5 text-lg font-extrabold text-emerald-600 dark:text-emerald-400">{totals.totalMcqs}</dd>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/80">
                <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Projects</dt>
                <dd className="mt-0.5 text-lg font-extrabold text-amber-600 dark:text-amber-400">{totals.totalProjects}</dd>
              </div>
            </dl>
          </div>

          {/* Live Working Interactive Hero IDE Widget */}
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 text-xs text-slate-100 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-sky-400">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Try Live Sandbox (JavaScript)</span>
                </div>
                <span className="rounded bg-sky-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">
                  Match: {heroAccuracy}%
                </span>
              </div>

              <div className="p-4">
                <label htmlFor="hero-live-editor" className="sr-only">
                  Interactive JavaScript sandbox editor
                </label>
                <textarea
                  id="hero-live-editor"
                  rows={4}
                  spellCheck={false}
                  value={heroCode}
                  onChange={(e) => {
                    setHeroCode(e.target.value);
                    setHeroResult(null);
                  }}
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 p-3 font-mono text-xs leading-relaxed text-sky-100 outline-none focus:border-sky-500"
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleHeroRun}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-sky-500 cursor-pointer"
                    >
                      <Play className="h-3 w-3 fill-white" />
                      Run Live
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHeroCode(HERO_TARGET_CODE);
                        setHeroResult(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 hover:bg-slate-700 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    Expected: {HERO_EXPECTED}
                  </span>
                </div>

                {heroResult && (
                  <div
                    role="status"
                    className={`mt-3 rounded-xl border px-3 py-2 font-mono text-xs ${
                      heroResult.ok
                        ? 'border-emerald-700 bg-emerald-950/60 text-emerald-300'
                        : 'border-rose-700 bg-rose-950/60 text-rose-300'
                    }`}
                  >
                    <strong>{heroResult.ok ? 'PASS:' : 'FAIL:'}</strong> {heroResult.text}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Domain Categories Strip */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Browse By Technology Domain
          </h2>
          <Link to="/tracks" className="text-xs font-bold text-sky-600 hover:underline dark:text-sky-400">
            View all {totals.totalTracks} tracks &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {CATEGORY_LABELS.filter((c) => c.id !== 'all').map((cat) => {
            const count = tracks.filter((t) => t.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/tracks?cat=${cat.id}`}
                className="rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="text-xs font-bold text-slate-900 truncate dark:text-white">{cat.label}</div>
                <div className="mt-0.5 text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                  {pluralize(count, 'track')}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How CodePulse Works (3 Mastery Reps) */}
      <section className="space-y-5">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            The 3-Rep System
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            How CodePulse Builds Real Fluency
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
              1. Learn &amp; Inspect
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Study clean, non-duplicated concept breakdowns, complexity trade-offs, and step-by-step annotated
              examples tailored to each language.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
              <Keyboard className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
              2. Type &amp; Run Live (Reps 1–3)
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Build syntax muscle memory in Ghost-Code mode (with paste blocked), then prove recall in Free-Code
              mode with real PASS/FAIL output &amp; mobile/SQL previews.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
              3. Judge, Quiz &amp; Certify
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Submit solutions against hidden test cases, verify quizzes with instant explanations, queue spaced
              reviews, and claim track certificates.
            </p>
          </div>
        </div>
      </section>

      {/* Continue Learning & Recommended Topics */}
      {(lastVisitedInfo || inProgressTracks.length > 0) && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Continue Where You Left Off
            </h2>
            <Link to="/dashboard" className="text-xs font-bold text-sky-600 hover:underline dark:text-sky-400">
              Full Dashboard &rarr;
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {lastVisitedInfo && (
              <Link
                to={`/tracks/${lastVisitedInfo.track.id}/${lastVisitedInfo.lesson.id}`}
                className="flex flex-col justify-between rounded-2xl border border-sky-200 bg-sky-50/70 p-5 transition hover:-translate-y-0.5 hover:border-sky-400 dark:border-sky-800 dark:bg-sky-950/30"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    <Play className="h-3 w-3 fill-white" />
                    Last Active Lesson
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                    {lastVisitedInfo.lesson.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {lastVisitedInfo.track.shortName} &bull; Topic {lastVisitedInfo.lesson.stepNumber}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-300">
                  Resume Practice <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            )}

            {inProgressTracks.map(({ track, completed, total, pct }) => (
              <Link
                key={track.id}
                to={`/tracks/${track.id}`}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-3">
                  <LanguageLogo trackId={track.id} className="h-10 w-10 shrink-0 p-1.5" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{track.name}</h3>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {completed} of {total} topics completed ({pct}%)
                    </div>
                  </div>
                </div>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-sky-600" style={{ width: `${pct}%` }} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Core Tracks */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Popular Engineering Tracks
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Hand-picked starting points backed by full verified syllabi &amp; quizzes
            </p>
          </div>
          <Link
            to="/tracks"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:underline dark:text-sky-400"
          >
            Browse all {totals.totalTracks} tracks
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTracks.map((track) => {
            const metrics = getTrackMetrics(track);
            return (
              <Link
                key={track.id}
                to={`/tracks/${track.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <LanguageLogo trackId={track.id} className="h-11 w-11 shrink-0 p-2" />
                    <div>
                      <span className="inline-block rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        {metrics.honestBadge}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
                        {track.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 line-clamp-2 dark:text-slate-300">
                    {track.tagline}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-sky-600" />
                    {pluralize(metrics.moduleCount, 'module')} &bull;{' '}
                    {pluralize(metrics.mcqCount, 'MCQ')}
                  </span>
                  <span className="font-bold text-sky-600 dark:text-sky-400">Open &rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Roadmaps, Practice & Projects Showcase */}
      <section className="grid gap-5 lg:grid-cols-3">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
              <Compass className="h-3.5 w-3.5" />
              Guided Roadmaps
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
              Structured Career Paths
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Follow step-by-step paths like DSA in 30 Days, Python Job-Ready, and Full-Stack Web Path with clear
              prerequisites.
            </p>
          </div>
          <Link
            to="/roadmaps"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:underline dark:text-sky-400"
          >
            Explore Roadmaps <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Cpu className="h-3.5 w-3.5" />
              Problem Bank &amp; Interview Prep
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
              {pluralize(totals.totalExercises, 'Coding Challenge')}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Filter coding challenges across DSA, Python, JS, React &amp; SQL by difficulty and submit against visible +
              hidden test cases.
            </p>
          </div>
          <Link
            to="/practice"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Open Problem Bank <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              <FolderGit2 className="h-3.5 w-3.5" />
              Hands-On Capstones
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
              {pluralize(totals.totalProjects, 'Real-World Project')}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Build LRU caches, graph pathfinders, SQL schemas, Flutter widgets, and CLI utilities with guided steps.
            </p>
          </div>
          <Link
            to="/projects"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:underline dark:text-amber-400"
          >
            Browse All Projects <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Recommended Next + Featured Projects Quick Grid */}
      {recommendedNext.length > 0 && (
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-6">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Recommended Next Lessons
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {recommendedNext.map(({ track, lesson }) => (
                <Link
                  key={lesson.id}
                  to={`/tracks/${track.id}/${lesson.id}`}
                  className="flex min-w-0 items-start gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900"
                >
                  <LanguageLogo trackId={track.id} className="h-9 w-9 shrink-0 p-1" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                      {track.shortName} &bull; {lesson.difficulty}
                    </div>
                    <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {lesson.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-6">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Featured Projects Preview
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {sampleProjects.map(({ track, project }) => (
                <Link
                  key={project.id}
                  to={`/projects`}
                  className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="text-[10px] font-bold text-amber-700 dark:text-amber-400">
                    {track.shortName} &bull; {project.difficulty}
                  </div>
                  <div className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why CodePulse Features */}
      <section className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 dark:border-slate-800 dark:bg-slate-900">
        <div className="max-w-xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Why CodePulse
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Engineered Around Retention, Honesty &amp; Real Execution
          </h2>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Zap,
              title: 'Instant Load, Zero Clutter',
              desc: 'Opens straight to curriculum with Cmd/Ctrl+K instant search and zero pop-under ads.'
            },
            {
              icon: Smartphone,
              title: 'Mobile Phone & SQL Previews',
              desc: 'Test Flutter/React Native UI states on interactive 375x680 frames and run SQL DDL live.'
            },
            {
              icon: CheckCircle2,
              title: 'Strict Output Checking',
              desc: 'Line-by-line mismatch diffs compare Your Output cleanly against Expected Output.'
            },
            {
              icon: ShieldCheck,
              title: 'Verified Certificates',
              desc: 'Earn downloadable certificates with verification IDs and public profile portfolios.'
            }
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="space-y-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{feat.title}</h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="mx-auto max-w-3xl space-y-4">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
            <HelpCircle className="h-3.5 w-3.5" />
            FAQ
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-bold text-slate-900 hover:bg-slate-50 dark:text-white dark:hover:bg-slate-800/60 cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 py-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="rounded-3xl bg-slate-900 p-8 text-center text-white shadow-md sm:p-10 dark:border dark:border-slate-800">
        <h2 className="text-2xl font-extrabold sm:text-3xl">
          Ready to Build Real Coding Confidence?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
          Pick any of the {totals.totalTracks} tracks, complete your first 3 syntax reps today, and track your
          daily streak and certificates.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/tracks"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-400"
          >
            <Code2 className="h-4 w-4" />
            Explore All {totals.totalTracks} Tracks
          </Link>
          {!user && (
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-700 cursor-pointer"
            >
              <Flame className="h-4 w-4 text-amber-400" />
              Create Free Account
            </button>
          )}
        </div>
      </section>
    </motion.div>
  );
};
