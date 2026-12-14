import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  FolderGit2,
  HelpCircle,
  Play,
  RotateCcw,
  Share2
} from 'lucide-react';
import { buildCanonicalUrl } from '../config/site';
import { getAllLessonsInTrack } from '../data/tracks';
import type { McqItem, Track, UserProgress } from '../types/curriculum';
import { useDocumentMeta } from '../utils/seo';
import { getTrackMetrics, pluralize } from '../utils/trackStats';
import { LanguageLogo } from './LanguageLogo';

interface TrackDetailViewProps {
  track: Track;
  allTracks?: Track[];
  progress: UserProgress;
  onBack: () => void;
  onSelectLesson: (lessonId: string) => void;
  onResolveWrongAnswer?: (questionId: string) => void;
  onToggleBookmark?: (lessonId: string) => void;
}

const DIFFICULTY_STYLES: Record<string, string> = {
  Beginner: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  Elementary: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800',
  Intermediate: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  Advanced: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  Expert: 'bg-slate-900 text-white border-slate-900'
};

export const TrackDetailView: React.FC<TrackDetailViewProps> = ({
  track,
  allTracks = [],
  progress,
  onBack,
  onSelectLesson,
  onResolveWrongAnswer,
  onToggleBookmark
}) => {
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [collapsedModules, setCollapsedModules] = useState<Record<string, boolean>>({});
  const [selectedTestAnswers, setSelectedTestAnswers] = useState<Record<string, number>>({});

  const metrics = getTrackMetrics(track);
  useDocumentMeta({
    title: `${track.courseTitle || track.name} — ${metrics.topicCount} Topics`,
    description: `${track.description} Includes ${pluralize(metrics.moduleCount, 'module')}, ${pluralize(metrics.topicCount, 'topic')}, and ${pluralize(metrics.mcqCount, 'MCQ')}.`,
    path: `/tracks/${track.id}`,
    keywords: `${track.name}, ${track.shortName} tutorial, ${track.name} course, ${track.name} interview questions, ${track.name} projects, CodePulse`,
    jsonLd: [
      {
        '@type': 'Course',
        name: track.courseTitle || track.name,
        description: track.description,
        url: buildCanonicalUrl(`/tracks/${track.id}`),
        provider: {
          '@type': 'Organization',
          name: 'CodePulse',
          sameAs: buildCanonicalUrl('/')
        },
        educationalLevel: metrics.primaryDifficulty,
        numberOfCredits: metrics.topicCount,
        offers: {
          '@type': 'Offer',
          category: 'Free',
          price: '0',
          priceCurrency: 'USD'
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: buildCanonicalUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Tracks', item: buildCanonicalUrl('/tracks') },
          { '@type': 'ListItem', position: 3, name: track.name, item: buildCanonicalUrl(`/tracks/${track.id}`) }
        ]
      }
    ]
  });

  const allLessons = getAllLessonsInTrack(track);
  const completedCount = allLessons.filter(
    (l) => Boolean(progress.completedLessons[l.id]) || (progress.repsByLesson[l.id] || 0) >= 3
  ).length;
  const pct = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0;

  const firstLesson = allLessons[0];
  const isTrackBookmarked = Boolean(firstLesson && progress.bookmarks[firstLesson.id]);

  const nextLesson =
    allLessons.find(
      (l) => !progress.completedLessons[l.id] && (progress.repsByLesson[l.id] || 0) < 3
    ) || allLessons[0];

  const wrongAnswersForTrack = Object.values(progress.wrongAnswers || {}).filter(
    (w) => w.trackId === track.id
  );

  const learningOutcomes = useMemo(() => {
    const bullets: string[] = [];
    for (const mod of track.modules) {
      for (const l of mod.lessons) {
        if (l.title) bullets.push(l.title);
      }
    }
    return bullets.slice(0, 6);
  }, [track]);

  const relatedTracks = useMemo(
    () =>
      allTracks
        .filter((t) => t.id !== track.id && t.category === track.category)
        .slice(0, 3),
    [allTracks, track.id, track.category]
  );

  const hoursText =
    metrics.totalMinutes >= 60
      ? `${(metrics.totalMinutes / 60).toFixed(1)} hrs`
      : `${metrics.totalMinutes} min`;

  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (pct / 100) * ringCircumference;

  const handleShareTrack = async () => {
    try {
      await navigator.clipboard.writeText(buildCanonicalUrl(`/tracks/${track.id}`));
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      setCopiedShare(false);
    }
  };

  const renderAssessmentBlock = (title: string, items: McqItem[]) => (
    <div className="mt-4 space-y-3 rounded-xl border border-sky-200 bg-sky-50/40 p-4 dark:border-sky-900 dark:bg-sky-950/20">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
        <HelpCircle className="h-4 w-4" />
        {title}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((q, idx) => {
          const picked = selectedTestAnswers[q.id];
          const hasPicked = picked !== undefined;
          return (
            <div
              key={q.id}
              className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {idx + 1}. {q.question}
              </div>
              <div className="space-y-1">
                {q.options.map((opt, oIdx) => {
                  let cls =
                    'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                  if (hasPicked) {
                    if (oIdx === q.correctIndex)
                      cls =
                        'border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200';
                    else if (oIdx === picked)
                      cls =
                        'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200';
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        setSelectedTestAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                      }
                      className={`w-full rounded-lg border px-2.5 py-1.5 text-left text-xs cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {hasPicked && (
                <div className="text-[11px] text-slate-600 dark:text-slate-300">{q.explanation}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6"
    >
      {/* Breadcrumb & Actions Row */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All {allTracks.length || ''} Tracks
          </button>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200">{track.name}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {firstLesson && onToggleBookmark && (
            <button
              type="button"
              onClick={() => onToggleBookmark(firstLesson.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                isTrackBookmarked
                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isTrackBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
              {isTrackBookmarked ? 'Bookmarked' : 'Bookmark Track'}
            </button>
          )}
          <button
            type="button"
            onClick={handleShareTrack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            {copiedShare ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
            {copiedShare ? 'Link Copied' : 'Share'}
          </button>
          <button
            type="button"
            onClick={() => setBookmarksOnly((b) => !b)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              bookmarksOnly
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {bookmarksOnly ? 'Showing Saved' : 'Filter Bookmarked'}
          </button>
        </div>
      </div>

      {/* Hero Overview Card with Progress Ring */}
      <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <LanguageLogo trackId={track.id} className="h-16 w-16 shrink-0 p-2.5" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {metrics.honestBadge}
                </span>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {metrics.primaryDifficulty}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                  <Award className="h-3.5 w-3.5" />
                  Certificate Included
                </span>
              </div>

              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {track.courseTitle || track.name}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {track.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span>{pluralize(metrics.moduleCount, 'Module')}</span>
                <span>&bull;</span>
                <span>{pluralize(metrics.topicCount, 'Topic')}</span>
                <span>&bull;</span>
                <span>{hoursText}</span>
                <span>&bull;</span>
                <span>{pluralize(metrics.mcqCount, 'MCQ')}</span>
                {metrics.projectCount > 0 && (
                  <>
                    <span>&bull;</span>
                    <span>{pluralize(metrics.projectCount, 'Project')}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Progress Ring Card */}
          <div className="flex flex-col items-stretch gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:min-w-[250px] dark:border-slate-700 dark:bg-slate-800/60">
            <div className="flex items-center gap-4">
              <svg className="h-16 w-16 shrink-0 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                <circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  strokeWidth="6"
                  fill="none"
                  className="stroke-slate-200 dark:stroke-slate-700"
                />
                <circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="stroke-sky-600 transition-all duration-500 dark:stroke-sky-400"
                />
              </svg>
              <div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-white">{pct}%</div>
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {completedCount} of {allLessons.length} completed
                </div>
              </div>
            </div>

            {pct === 100 && allLessons.length > 0 && (
              <Link
                to="/dashboard#certificates"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                <Award className="h-3.5 w-3.5" />
                Download Certificate
              </Link>
            )}

            {nextLesson && (
              <button
                type="button"
                onClick={() => onSelectLesson(nextLesson.id)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-sky-700 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-white" />
                {completedCount > 0 ? `Continue: Topic ${nextLesson.stepNumber}` : 'Start Topic 1'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* What You Will Learn Checklist */}
      {learningOutcomes.length > 0 && (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            What You Will Master in {track.shortName}
          </h2>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {learningOutcomes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Expandable Curriculum Modules */}
      <div className="mt-8 space-y-5">
        {track.modules.map((mod, mIdx) => {
          const visibleLessons = bookmarksOnly
            ? mod.lessons.filter((l) => progress.bookmarks[l.id])
            : mod.lessons;

          if (bookmarksOnly && visibleLessons.length === 0) return null;

          const isCollapsed = Boolean(collapsedModules[mod.id]);
          const modCompleted = mod.lessons.filter(
            (l) => Boolean(progress.completedLessons[l.id]) || (progress.repsByLesson[l.id] || 0) >= 3
          ).length;

          return (
            <section
              key={mod.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                aria-expanded={!isCollapsed}
                onClick={() =>
                  setCollapsedModules((prev) => ({ ...prev, [mod.id]: !prev[mod.id] }))
                }
                className="flex w-full items-center justify-between gap-4 bg-slate-50/80 px-5 py-4 text-left transition hover:bg-slate-100/70 dark:bg-slate-950/60 dark:hover:bg-slate-800/60 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-sky-700 dark:text-sky-400">
                    <span>
                      Module {mIdx + 1} of {track.modules.length}
                    </span>
                    <span className="text-slate-400">&bull;</span>
                    <span className="text-slate-600 dark:text-slate-300">
                      {modCompleted}/{mod.lessons.length} done
                    </span>
                  </div>
                  <h2 className="mt-0.5 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                    {mod.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{mod.description}</p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                    isCollapsed ? '' : 'rotate-180'
                  }`}
                />
              </button>

              {!isCollapsed && (
                <div className="divide-y divide-slate-100 p-3 sm:p-4 dark:divide-slate-800">
                  {visibleLessons.map((lesson) => {
                    const reps = progress.repsByLesson[lesson.id] || 0;
                    const isCompleted = Boolean(progress.completedLessons[lesson.id]) || reps >= 3;
                    const isBookmarked = Boolean(progress.bookmarks[lesson.id]);

                    return (
                      <div
                        key={lesson.id}
                        onClick={() => onSelectLesson(lesson.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectLesson(lesson.id);
                          }
                        }}
                        className="group flex flex-col gap-3 rounded-xl px-3 py-3.5 transition hover:bg-sky-50/60 sm:flex-row sm:items-center sm:justify-between dark:hover:bg-slate-800/60 cursor-pointer"
                      >
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                              isCompleted
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'border border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300'
                            }`}
                          >
                            {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : lesson.stepNumber}
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
                                {lesson.title}
                              </h3>
                              <span
                                className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${
                                  DIFFICULTY_STYLES[lesson.difficulty] || DIFFICULTY_STYLES.Beginner
                                }`}
                              >
                                {lesson.difficulty}
                              </span>
                              {isBookmarked && (
                                <Bookmark className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                              )}
                              {lesson.assessments && lesson.assessments.mcqs.length > 0 && (
                                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                  {lesson.assessments.mcqs.length} MCQs
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                              {lesson.shortSummary}
                            </p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" />~{lesson.estimatedMinutes} min
                              </span>
                              {lesson.complexity && (
                                <span className="inline-flex items-center gap-1 font-mono">
                                  <Cpu className="h-3 w-3 text-sky-600" />
                                  {lesson.complexity.time}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 pl-11 sm:pl-0">
                          <div className="text-left sm:text-right">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3].map((dot) => (
                                <span
                                  key={dot}
                                  className={`h-1.5 w-4 rounded-full ${
                                    reps >= dot
                                      ? isCompleted
                                        ? 'bg-emerald-500'
                                        : 'bg-sky-500'
                                      : 'bg-slate-200 dark:bg-slate-700'
                                  }`}
                                />
                              ))}
                            </div>
                            <div className="mt-1 text-[10px] font-semibold text-slate-500">
                              {Math.min(reps, 3)}/3 reps
                            </div>
                          </div>

                          <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 transition group-hover:bg-sky-600 group-hover:text-white dark:bg-sky-950 dark:text-sky-300">
                            Open <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {mod.chapterTest &&
                    mod.chapterTest.length > 0 &&
                    renderAssessmentBlock(`${mod.title} — Chapter Test`, mod.chapterTest)}
                </div>
              )}
            </section>
          );
        })}

        {track.finalAssessment &&
          track.finalAssessment.length > 0 &&
          renderAssessmentBlock(`${track.shortName} — Final Course Assessment`, track.finalAssessment)}

        {/* Course Projects */}
        {track.projects && track.projects.length > 0 && (
          <section className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <FolderGit2 className="h-5 w-5 text-sky-600" />
              Real-World Projects ({track.projects.length})
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {track.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="min-w-0 space-y-3 rounded-2xl border border-sky-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300">
                      {proj.difficulty} Project
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {proj.languageLabel}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{proj.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {proj.overview}
                  </p>
                  <pre className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-3 font-mono text-[11px] text-sky-100 dark:border-slate-700">
                    {proj.sourceCode}
                  </pre>
                  <div className="overflow-x-auto break-words rounded-lg border border-emerald-200 bg-emerald-50/50 px-3 py-2 font-mono text-[11px] text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                    Expected: {proj.expectedResult}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Wrong-Answer Review */}
        {wrongAnswersForTrack.length > 0 && (
          <section className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/40 p-5 dark:border-amber-800 dark:bg-amber-950/20">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-300">
              <RotateCcw className="h-4 w-4 text-amber-700" />
              Review Incorrect Answers ({wrongAnswersForTrack.length})
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {wrongAnswersForTrack.map((item) => (
                <div
                  key={item.questionId}
                  className="min-w-0 space-y-1.5 rounded-xl border border-amber-200 bg-white p-3.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                >
                  <div className="font-bold text-slate-900 dark:text-white">{item.question}</div>
                  <div className="text-rose-700 dark:text-rose-400">Your answer: {item.selectedOption}</div>
                  <div className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Correct: {item.correctOption}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">{item.explanation}</div>
                  {onResolveWrongAnswer && (
                    <button
                      type="button"
                      onClick={() => onResolveWrongAnswer(item.questionId)}
                      className="mt-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      Mark Reviewed
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Tracks */}
        {relatedTracks.length > 0 && (
          <section className="space-y-3 pt-4">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Related Tracks You Might Enjoy
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {relatedTracks.map((rt) => (
                <Link
                  key={rt.id}
                  to={`/tracks/${rt.id}`}
                  className="flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900"
                >
                  <LanguageLogo trackId={rt.id} className="h-9 w-9 shrink-0 p-1" />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {rt.name}
                    </div>
                    <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {rt.tagline}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </motion.div>
  );
};
