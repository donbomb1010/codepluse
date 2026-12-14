import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Cloud,
  Eraser,
  GripVertical,
  Lightbulb,
  ListTree,
  Play,
  RotateCcw,
  Send,
  Share2,
  Smartphone,
  Terminal,
  Trophy,
  XCircle
} from 'lucide-react';
import { buildCanonicalUrl } from '../config/site';
import { getAllLessonsInTrack } from '../data/tracks';
import type { ConceptLesson, Track, UserProgress, WrongAnswerEntry } from '../types/curriculum';
import {
  executeRemoteCode,
  executeUserCode,
  isLiveBrowserLanguage,
  runExerciseTestCases,
  type RunResult
} from '../utils/codeRunner';
import { useDocumentMeta } from '../utils/seo';
import { executeSqlScript } from '../utils/sqlEngine';
import { GhostCodeEditor, type EditorMode } from './GhostCodeEditor';
import { LanguageLogo } from './LanguageLogo';
import { MobileOutputScreen } from './MobileOutputScreen';
import { SqlTableView } from './SqlTableView';
import { TopicKnowledgeView } from './TopicKnowledgeView';

interface PracticeWorkspaceProps {
  track: Track;
  lesson: ConceptLesson;
  progress: UserProgress;
  onBackToTrack: () => void;
  onSelectLesson: (lessonId: string) => void;
  onRecordRepetition: (lessonId: string, wpm: number, accuracy: number) => void;
  onToggleCompleted: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onSaveNote: (lessonId: string, note: string) => void;
  onSaveQuizScore: (lessonId: string, score: number, total: number) => void;
  onRecordWrongAnswer?: (entry: WrongAnswerEntry) => void;
  discussionSlot?: React.ReactNode;
}

export const PracticeWorkspace: React.FC<PracticeWorkspaceProps> = ({
  track,
  lesson,
  progress,
  onBackToTrack,
  onSelectLesson,
  onRecordRepetition,
  onToggleCompleted,
  onToggleBookmark,
  onSaveNote,
  onSaveQuizScore,
  onRecordWrongAnswer,
  discussionSlot
}) => {
  useDocumentMeta({
    title: `${lesson.title} — ${track.shortName}`,
    description: `${lesson.shortSummary} Practice ${track.shortName} interactively on CodePulse with examples, exercises, and quizzes.`,
    path: `/tracks/${track.id}/${lesson.id}`,
    ogType: 'article',
    keywords: `${lesson.title}, ${track.name}, ${track.shortName}, ${(lesson.subtopics || []).slice(0, 4).join(', ')}, CodePulse`,
    jsonLd: [
      {
        '@type': 'LearningResource',
        name: lesson.title,
        description: lesson.shortSummary,
        url: buildCanonicalUrl(`/tracks/${track.id}/${lesson.id}`),
        learningResourceType: 'Interactive Practice Lesson',
        educationalLevel: lesson.difficulty,
        isAccessibleForFree: true,
        timeRequired: `PT${lesson.estimatedMinutes}M`,
        provider: {
          '@type': 'Organization',
          name: 'CodePulse',
          sameAs: buildCanonicalUrl('/')
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: buildCanonicalUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Tracks', item: buildCanonicalUrl('/tracks') },
          { '@type': 'ListItem', position: 3, name: track.name, item: buildCanonicalUrl(`/tracks/${track.id}`) },
          { '@type': 'ListItem', position: 4, name: lesson.title, item: buildCanonicalUrl(`/tracks/${track.id}/${lesson.id}`) }
        ]
      }
    ]
  });

  const allLessons = useMemo(() => getAllLessonsInTrack(track), [track]);
  const currentIndex = allLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < allLessons.length - 1
      ? allLessons[currentIndex + 1]
      : null;

  const variantKeys = lesson.variants ? Object.keys(lesson.variants) : [];
  const [selectedVariant, setSelectedVariant] = useState<string>(variantKeys[0] || '');
  const resolvedVariant =
    selectedVariant && lesson.variants?.[selectedVariant]
      ? selectedVariant
      : variantKeys[0] || '';

  const activeVariant =
    resolvedVariant && lesson.variants ? lesson.variants[resolvedVariant] : null;
  const targetCode = activeVariant ? activeVariant.code : lesson.code;
  const expectedOutput = activeVariant
    ? activeVariant.expectedOutput
    : lesson.expectedOutput;
  const activeLanguageLabel = activeVariant ? activeVariant.label : lesson.languageLabel;

  const isMobileDefault =
    lesson.previewKind === 'mobile-html' ||
    lesson.previewKind === 'mobile-css' ||
    lesson.previewKind === 'mobile-flutter' ||
    lesson.previewKind === 'mobile-rn';

  const splitContainerRef = useRef<HTMLDivElement | null>(null);
  const [leftPanePct, setLeftPanePct] = useState<number>(43);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showStdin, setShowStdin] = useState(false);
  const [showHintBox, setShowHintBox] = useState(false);
  const [stdinInput, setStdinInput] = useState('');
  const [editorMode, setEditorMode] = useState<EditorMode>('ghost');
  const [outputTab, setOutputTab] = useState<'console' | 'mobile'>(
    isMobileDefault ? 'mobile' : 'console'
  );
  const [userCode, setUserCode] = useState('');
  const [repCycle, setRepCycle] = useState(0);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [remoteRunning, setRemoteRunning] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [repBanner, setRepBanner] = useState<{
    repNum: number;
    wpm: number;
    accuracy: number;
  } | null>(null);

  const currentReps = progress.repsByLesson[lesson.id] || 0;
  const isMastered = currentReps >= 3;
  const isBookmarked = Boolean(progress.bookmarks[lesson.id]);
  const isCompleted = Boolean(progress.completedLessons[lesson.id]) || isMastered;
  const liveBrowserSupported = isLiveBrowserLanguage(activeLanguageLabel);
  const isSql = lesson.runnerKind === 'sql';
  const shareUrl = buildCanonicalUrl(`/tracks/${track.id}/${lesson.id}`);

  const lessonHintText =
    lesson.exercises?.[0]?.hint ||
    lesson.keyTakeaways?.[0] ||
    `Focus carefully on ${lesson.title} syntax structure before running.`;

  const startResizeDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const container = splitContainerRef.current;
    if (!container) return;

    const onMove = (ev: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      setLeftPanePct(Math.min(60, Math.max(30, pct)));
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleVariantChange = (key: string) => {
    setSelectedVariant(key);
    setUserCode('');
    setRunResult(null);
    setRepBanner(null);
  };

  const handleLoadCodeInEditor = (code: string, mode: EditorMode = 'free') => {
    setEditorMode(mode);
    setUserCode(code);
    setRepBanner(null);
    setRunResult(null);
  };

  const handleRunCode = () => {
    const result = executeUserCode(
      userCode,
      targetCode,
      expectedOutput,
      activeLanguageLabel,
      stdinInput
    );
    setRunResult(result);
    return result;
  };

  const handleRunRemote = async () => {
    const source = userCode.trim() ? userCode : targetCode;
    setRemoteRunning(true);
    try {
      const result = await executeRemoteCode(
        activeLanguageLabel,
        source,
        stdinInput,
        expectedOutput
      );
      setRunResult(result);
    } finally {
      setRemoteRunning(false);
    }
  };

  const handleRepetitionAchieved = (wpm: number, accuracy: number) => {
    const nextRep = currentReps + 1;
    onRecordRepetition(lesson.id, wpm, accuracy);
    setRepBanner({ repNum: nextRep, wpm, accuracy });
    const result = executeUserCode(
      targetCode,
      targetCode,
      expectedOutput,
      activeLanguageLabel,
      stdinInput
    );
    setRunResult(result);
  };

  const handleSubmitAndVerify = () => {
    const primaryEx = lesson.exercises?.[0];
    if (
      editorMode === 'free' &&
      primaryEx &&
      primaryEx.testCases.length > 0 &&
      userCode.trim() !== targetCode.trim() &&
      userCode.includes('stdin')
    ) {
      const results = runExerciseTestCases(
        userCode,
        activeLanguageLabel,
        primaryEx.testCases,
        primaryEx.solutionCode
      );
      const passedAll = results.every((r) => r.passed);
      setRunResult({
        success: passedAll,
        passedExpected: passedAll,
        output: results.map((r) => `TC${r.index}: ${r.passed ? 'PASS' : 'FAIL'} (${r.actualOutput})`).join('\n'),
        mode: 'live-js',
        runtimeLabel: 'Hidden Test Cases Judge',
        diffSummary: passedAll ? undefined : 'One or more hidden test cases failed.'
      });
      if (passedAll) {
        handleRepetitionAchieved(42, 100);
      }
      return;
    }

    const result = handleRunCode();
    if (result.success && result.passedExpected !== false) {
      handleRepetitionAchieved(40, 100);
    }
  };

  const handleStartNextRep = () => {
    setUserCode('');
    setRepBanner(null);
    setRepCycle((c) => c + 1);
    if (currentReps === 2) {
      setEditorMode('free');
    }
  };

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto w-full max-w-7xl overflow-x-hidden px-3 pb-16 pt-5 sm:px-6"
    >
      {/* Top Action & Navigation Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackToTrack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{track.shortName}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSidebar((s) => !s)}
            aria-expanded={showSidebar}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              showSidebar
                ? 'border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <ListTree className="h-3.5 w-3.5" />
            <span>Syllabus ({allLessons.length})</span>
          </button>

          <div className="flex items-center gap-1.5">
            <LanguageLogo trackId={track.id} className="h-6 w-6 p-0.5 shrink-0" />
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Topic {lesson.stepNumber} of {allLessons.length}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleBookmark(lesson.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Save topic bookmark'}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              isBookmarked
                ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleCompleted(lesson.id)}
            aria-label={isCompleted ? 'Mark incomplete' : 'Mark topic complete'}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              isCompleted
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isCompleted ? 'Completed' : 'Complete'}</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShareOpen((v) => !v)}
              aria-label="Share this lesson"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>
            {shareOpen && (
              <div className="absolute right-0 z-30 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  Share this lesson
                </div>
                <div className="mt-2 grid gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={handleCopyShareUrl}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <span>{copiedLink ? 'Link Copied!' : 'Copy Lesson Link'}</span>
                    {copiedLink && <Check className="h-3.5 w-3.5 text-emerald-600" />}
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`Learn ${lesson.title} on CodePulse: ${shareUrl}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-emerald-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Share on WhatsApp
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Practicing ${lesson.title} (${track.shortName}) on CodePulse`)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-sky-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Share on X
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-sky-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Share on LinkedIn
                  </a>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-sky-50 hover:text-sky-700 disabled:opacity-40 disabled:pointer-events-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-100 disabled:opacity-40 disabled:pointer-events-none dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300 cursor-pointer"
          >
            Next
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Horizontal Topic Selector Strip (Overflow-contained cleanly) */}
      <div className="mb-5 flex w-full max-w-full items-center gap-1.5 overflow-x-auto pb-1">
        {allLessons.map((item) => {
          const isCurrent = item.id === lesson.id;
          const itemDone =
            Boolean(progress.completedLessons[item.id]) ||
            (progress.repsByLesson[item.id] || 0) >= 3;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectLesson(item.id)}
              className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                isCurrent
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : itemDone
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {item.stepNumber}. {item.title}
            </button>
          );
        })}
      </div>

      {/* Optional Collapsible Syllabus Drawer above / beside workspace */}
      {showSidebar && (
        <aside className="mb-5 max-h-80 w-full max-w-full overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {track.shortName} Complete Syllabus ({allLessons.length} Topics)
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {track.modules.map((mod) => (
              <div key={mod.id} className="space-y-1.5 min-w-0">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">{mod.title}</div>
                <div className="space-y-1">
                  {mod.lessons.map((item) => {
                    const active = item.id === lesson.id;
                    const done =
                      Boolean(progress.completedLessons[item.id]) ||
                      (progress.repsByLesson[item.id] || 0) >= 3;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectLesson(item.id);
                          setShowSidebar(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition cursor-pointer ${
                          active
                            ? 'border border-sky-200 bg-sky-50 font-bold text-sky-700 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300'
                            : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate">
                          {item.stepNumber}. {item.title}
                        </span>
                        {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* Main Split IDE Layout: Stacked clean on Mobile (< lg), Resizable horizontal split on Desktop (lg+) */}
      <div
        ref={splitContainerRef}
        className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-0 min-w-0 w-full"
      >
        {/* LEFT PANE: Learn / Examples / Practice / Quiz / Notes */}
        <div
          className="min-w-0 w-full space-y-5 lg:shrink-0 lg:pr-2"
          style={{ flexBasis: `${leftPanePct}%` }}
        >
          <TopicKnowledgeView
            key={lesson.id}
            track={track}
            lesson={lesson}
            allLessonsInTrack={allLessons}
            progress={progress}
            onLoadCodeInEditor={handleLoadCodeInEditor}
            onSelectLesson={onSelectLesson}
            onToggleCompleted={onToggleCompleted}
            onToggleBookmark={onToggleBookmark}
            onSaveNote={onSaveNote}
            onSaveQuizScore={onSaveQuizScore}
            onRecordWrongAnswer={onRecordWrongAnswer}
          />
          {discussionSlot}
        </div>

        {/* Desktop Resizable Splitter Handle */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize lesson and editor panels"
          onPointerDown={startResizeDrag}
          title="Drag to resize workspace panels"
          className="hidden lg:flex w-3 shrink-0 cursor-col-resize items-center justify-center self-stretch py-8 group"
        >
          <div className="flex h-16 w-2 items-center justify-center rounded-full bg-slate-200 transition group-hover:bg-sky-400 dark:bg-slate-700 dark:group-hover:bg-sky-500">
            <GripVertical className="h-3.5 w-3.5 text-slate-500 group-hover:text-white" />
          </div>
        </div>

        {/* RIGHT PANE: Reps + IDE Toolbar + Editor + Output */}
        <div className="min-w-0 w-full flex-1 space-y-4 lg:pl-2">
          {/* 3x Repetition Mastery & Variant Switcher */}
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  3x Practice Mastery
                </span>
                {isMastered && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    <Trophy className="h-3 w-3" />
                    Mastered
                  </span>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                {[1, 2, 3].map((rep) => {
                  const done = currentReps >= rep;
                  const active = currentReps + 1 === rep;
                  return (
                    <div
                      key={rep}
                      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                        done
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : active
                          ? 'border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                          : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-current" />
                      )}
                      Rep {rep}
                    </div>
                  );
                })}
              </div>
            </div>

            {variantKeys.length > 0 && lesson.variants && (
              <div className="flex flex-col items-start sm:items-end shrink-0">
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  Language Variant
                </span>
                <div className="mt-1 flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                  {variantKeys.map((key) => {
                    const variant = lesson.variants![key];
                    const selected = resolvedVariant === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleVariantChange(key)}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                          selected
                            ? 'bg-white text-sky-700 shadow-2xs dark:bg-slate-900 dark:text-sky-300'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                        }`}
                      >
                        {variant.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {repBanner && (
            <div className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-800 dark:bg-emerald-950/40">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Repetition {repBanner.repNum} Completed
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {repBanner.wpm} WPM &bull; {repBanner.accuracy}% accuracy
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleStartNextRep}
                  className="rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-50 dark:border-sky-800 dark:bg-slate-900 dark:text-sky-300 cursor-pointer"
                >
                  Practice Rep {repBanner.repNum + 1}
                </button>
                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(nextLesson.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                  >
                    Next: {nextLesson.title}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {showHintBox && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <strong>Hint:</strong> {lessonHintText}
            </div>
          )}

          {/* Code Editor */}
          <GhostCodeEditor
            key={`${lesson.id}-${resolvedVariant}-${repCycle}`}
            targetCode={targetCode}
            value={userCode}
            onChange={setUserCode}
            mode={editorMode}
            onModeChange={setEditorMode}
            onGhostComplete={handleRepetitionAchieved}
            onRunShortcut={handleRunCode}
            errorLine={runResult?.errorLine}
            languageLabel={activeLanguageLabel}
            disabled={Boolean(repBanner)}
          />

          {/* Console / Output & Controls */}
          <div className="min-w-0 w-full max-w-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setOutputTab('console')}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                      outputTab === 'console'
                        ? 'bg-white text-sky-700 shadow-2xs dark:bg-slate-900 dark:text-sky-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                    }`}
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    Console
                  </button>
                  <button
                    type="button"
                    onClick={() => setOutputTab('mobile')}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                      outputTab === 'mobile'
                        ? 'bg-white text-sky-700 shadow-2xs dark:bg-slate-900 dark:text-sky-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    Mobile Preview
                  </button>
                </div>

                <span
                  className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                    liveBrowserSupported || isSql
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                      : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                  }`}
                >
                  {isSql
                    ? 'Live Browser SQL'
                    : liveBrowserSupported
                    ? `Live Browser ${activeLanguageLabel}`
                    : `${activeLanguageLabel} Reference Check`}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowHintBox((h) => !h)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                    showHintBox
                      ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  <Lightbulb className="h-3 w-3" />
                  Hint
                </button>
                <button
                  type="button"
                  onClick={() => setShowStdin((v) => !v)}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                    showStdin
                      ? 'border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  Input
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUserCode('');
                    setRunResult(null);
                  }}
                  title="Clear workspace code"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
                >
                  <Eraser className="h-3 w-3" />
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadCodeInEditor(lesson.starterCode || targetCode, 'free')}
                  title="Reset to starter/target code"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleRunCode}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-sky-600 text-sky-600 dark:fill-sky-400" />
                  Run Code
                </button>

                {!liveBrowserSupported && !isSql && (
                  <button
                    type="button"
                    disabled={remoteRunning}
                    onClick={handleRunRemote}
                    title="Execute on remote sandbox compiler (/api/execute)"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
                  >
                    <Cloud className="h-3.5 w-3.5" />
                    {remoteRunning ? '...' : 'Remote'}
                  </button>
                )}

                {!repBanner && (
                  <button
                    type="button"
                    onClick={handleSubmitAndVerify}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 cursor-pointer"
                  >
                    <Send className="h-3 w-3" />
                    Submit
                  </button>
                )}
              </div>
            </div>

            {showStdin && (
              <div className="border-b border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
                <label className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  Custom Input (stdin — available via <code className="text-sky-700 dark:text-sky-400">stdin</code> /{' '}
                  <code className="text-sky-700 dark:text-sky-400">readLine()</code>)
                </label>
                <textarea
                  rows={2}
                  value={stdinInput}
                  onChange={(e) => setStdinInput(e.target.value)}
                  placeholder="Enter custom input lines..."
                  className="w-full rounded-lg border border-slate-200 bg-white p-2 font-mono text-xs text-slate-800 outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            )}

            {outputTab === 'console' && !liveBrowserSupported && !isSql && !isMobileDefault && (
              <div className="border-b border-amber-100 bg-amber-50/60 px-4 py-2 text-[11px] text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                <AlertCircle className="mr-1.5 inline h-3.5 w-3.5" />
                <strong>{activeLanguageLabel}</strong> cannot compile natively inside the browser. Clicking{' '}
                <strong>Run Code</strong> checks against the reference structure, or click <strong>Remote</strong> when{' '}
                <code className="font-mono">CODE_RUNNER_URL</code> is configured.
              </div>
            )}

            {outputTab === 'mobile' ? (
              <div className="min-w-0 w-full overflow-x-auto p-4">
                <MobileOutputScreen
                  trackId={track.id}
                  trackName={track.shortName}
                  lessonTitle={lesson.title}
                  languageLabel={activeLanguageLabel}
                  previewKind={lesson.previewKind}
                  mobileTemplate={lesson.mobileTemplate}
                  userCode={userCode}
                  targetCode={targetCode}
                  expectedOutput={expectedOutput}
                  runResult={runResult}
                  onRun={handleRunCode}
                />
              </div>
            ) : isSql ? (
              <div className="min-w-0 w-full space-y-2 overflow-x-auto p-4">
                {!runResult && (
                  <div className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                    Live Database Preview (Click &ldquo;Run Code&rdquo; to execute your SQL statements)
                  </div>
                )}
                <SqlTableView
                  result={
                    runResult?.sqlResult ||
                    executeSqlScript(userCode.trim() ? userCode : targetCode)
                  }
                />
              </div>
            ) : (
              <div className="min-w-0 space-y-3 p-4">
                {runResult && (
                  <div
                    role="status"
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold ${
                      !runResult.success || runResult.passedExpected === false
                        ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {!runResult.success || runResult.passedExpected === false ? (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      <span>
                        {!runResult.success
                          ? `FAIL — Execution Error${runResult.errorLine ? ` (Line ${runResult.errorLine})` : ''}`
                          : runResult.passedExpected === true
                          ? 'PASS — Your Output matches Expected Output'
                          : 'FAIL — Output does not match Expected Output'}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium opacity-80">
                      {runResult.runtimeLabel}
                    </span>
                  </div>
                )}

                {runResult?.diffSummary && runResult.passedExpected === false && (
                  <div className="max-w-full overflow-x-auto rounded-xl border border-rose-200 bg-rose-50/50 px-3 py-2 font-mono text-[11px] text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                    Difference: {runResult.diffSummary}
                  </div>
                )}

                <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Your Output
                    </div>
                    {runResult ? (
                      <pre
                        className={`mt-1.5 min-h-[64px] max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border p-3 font-mono text-xs leading-relaxed ${
                          !runResult.success || runResult.passedExpected === false
                            ? 'border-rose-200 bg-rose-50/50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                            : 'border-emerald-200 bg-emerald-50/40 text-slate-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-slate-100'
                        }`}
                      >
                        {runResult.error ? runResult.error : runResult.output || '(no output)'}
                      </pre>
                    ) : (
                      <div className="mt-1.5 flex min-h-[64px] items-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-3 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-400">
                        Click &ldquo;Run Code&rdquo; or finish typing the ghost-code to see output.
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Expected Output
                    </div>
                    <pre className="mt-1.5 min-h-[64px] max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-sky-100 bg-sky-50/40 p-3 font-mono text-xs leading-relaxed text-slate-700 dark:border-sky-900 dark:bg-sky-950/30 dark:text-slate-200">
                      {expectedOutput}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
