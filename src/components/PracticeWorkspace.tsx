import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ListTree,
  Play,
  RotateCcw,
  Smartphone,
  Terminal,
  Trophy
} from 'lucide-react';
import { getAllLessonsInTrack } from '../data/tracks';
import type { ConceptLesson, Track, UserProgress, WrongAnswerEntry } from '../types/curriculum';
import { executeUserCode, type RunResult } from '../utils/codeRunner';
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
  onRecordWrongAnswer
}) => {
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

  const [showSidebar, setShowSidebar] = useState(false);
  const [showStdin, setShowStdin] = useState(false);
  const [stdinInput, setStdinInput] = useState('');
  const [editorMode, setEditorMode] = useState<EditorMode>('ghost');
  const [outputTab, setOutputTab] = useState<'console' | 'mobile'>(
    isMobileDefault ? 'mobile' : 'console'
  );
  const [userCode, setUserCode] = useState('');
  const [repCycle, setRepCycle] = useState(0);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [repBanner, setRepBanner] = useState<{
    repNum: number;
    wpm: number;
    accuracy: number;
  } | null>(null);

  const currentReps = progress.repsByLesson[lesson.id] || 0;
  const isMastered = currentReps >= 3;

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

  const handleFreeVerifyAndComplete = () => {
    const result = handleRunCode();
    if (result.success) {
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-7xl px-4 pb-16 pt-5 sm:px-6"
    >
      {/* Top Step Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToTrack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {track.shortName} Curriculum
          </button>

          <button
            type="button"
            onClick={() => setShowSidebar((s) => !s)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              showSidebar
                ? 'border-sky-300 bg-sky-50 text-sky-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <ListTree className="h-3.5 w-3.5" />
            Syllabus ({allLessons.length})
          </button>

          <div className="flex items-center gap-2">
            <LanguageLogo trackId={track.id} className="h-7 w-7 p-1" />
            <span className="text-xs font-semibold text-slate-500">
              Topic {lesson.stepNumber} of {allLessons.length}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-sky-50 hover:text-sky-700 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-100 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            Next Topic
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Step Selector Strip */}
      <div className="mb-5 flex items-center gap-1.5 overflow-x-auto pb-1">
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
              className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                isCurrent
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : itemDone
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:text-sky-700'
              }`}
            >
              {item.stepNumber}. {item.title}
            </button>
          );
        })}
      </div>

      {/* Main Layout (Optional Syllabus Sidebar + Split Workspace) */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {showSidebar && (
          <aside className="rounded-2xl border border-slate-200 bg-white p-4 space-y-4 lg:col-span-3 max-h-[760px] overflow-y-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {track.shortName} Syllabus
            </div>
            {track.modules.map((mod) => (
              <div key={mod.id} className="space-y-1.5">
                <div className="text-xs font-bold text-slate-800">{mod.title}</div>
                <div className="space-y-1">
                  {mod.lessons.map((item) => {
                    const active = item.id === lesson.id;
                    const done =
                      Boolean(progress.completedLessons[item.id]) ||
                      (progress.repsByLesson[item.id] || 0) >= 3;
                    const saved = Boolean(progress.bookmarks[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectLesson(item.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition cursor-pointer ${
                          active
                            ? 'bg-sky-50 font-bold text-sky-700 border border-sky-200'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className="truncate">
                          {item.stepNumber}. {item.title}
                        </span>
                        <span className="flex items-center gap-1 shrink-0">
                          {saved && <Bookmark className="h-3 w-3 fill-amber-400 text-amber-500" />}
                          {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </aside>
        )}

        {/* LEFT PANE: Full Educational Tabs (Learn / Examples / Exercises / Quiz / Notes) */}
        <div className={showSidebar ? 'lg:col-span-4' : 'lg:col-span-5'}>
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
        </div>

        {/* RIGHT PANE: Repetition Bar, Ghost Editor, Stdin & Console/Mobile Output */}
        <div className={`space-y-4 ${showSidebar ? 'lg:col-span-5' : 'lg:col-span-7'}`}>
          {/* 3x Repetition Mastery & Variant Bar */}
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  3x Practice Mastery
                </span>
                {isMastered && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                    <Trophy className="h-3 w-3" />
                    Mastered
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center gap-2">
                {[1, 2, 3].map((rep) => {
                  const done = currentReps >= rep;
                  const active = currentReps + 1 === rep;
                  return (
                    <div
                      key={rep}
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold ${
                        done
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : active
                          ? 'border-sky-300 bg-sky-50 text-sky-700'
                          : 'border-slate-200 bg-slate-50 text-slate-400'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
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
              <div className="flex flex-col items-start sm:items-end">
                <span className="text-[11px] font-semibold text-slate-500">Language</span>
                <div className="mt-1 flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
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
                            ? 'bg-white text-sky-700 shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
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
            <div className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Repetition {repBanner.repNum} Completed
                  </div>
                  <div className="text-xs text-slate-600">
                    {repBanner.wpm} WPM &bull; {repBanner.accuracy}% accuracy
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleStartNextRep}
                  className="rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-50 cursor-pointer"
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

          {/* Ghost-Code / Free-Code Workspace */}
          <GhostCodeEditor
            key={`${lesson.id}-${resolvedVariant}-${repCycle}`}
            targetCode={targetCode}
            value={userCode}
            onChange={setUserCode}
            mode={editorMode}
            onModeChange={setEditorMode}
            onGhostComplete={handleRepetitionAchieved}
            disabled={Boolean(repBanner)}
          />

          {/* Output Panel: Console, Stdin & Live Mobile Screen */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50 px-4 py-2.5">
              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                <button
                  type="button"
                  onClick={() => setOutputTab('console')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    outputTab === 'console'
                      ? 'bg-white text-sky-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  Console ({activeLanguageLabel})
                </button>
                <button
                  type="button"
                  onClick={() => setOutputTab('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    outputTab === 'mobile'
                      ? 'bg-white text-sky-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  Mobile Screen Output
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowStdin((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                    showStdin
                      ? 'border-sky-300 bg-sky-50 text-sky-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Custom Input
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadCodeInEditor(lesson.starterCode || targetCode, 'free')}
                  title="Reset workspace to starter code"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleRunCode}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-100 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-sky-600 text-sky-600" />
                  Run Code
                </button>

                {editorMode === 'free' && !repBanner && (
                  <button
                    type="button"
                    onClick={handleFreeVerifyAndComplete}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verify &amp; Count Rep
                  </button>
                )}
              </div>
            </div>

            {showStdin && (
              <div className="border-b border-slate-200 bg-slate-50/70 px-4 py-3">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Custom Input (stdin — available via <code className="text-sky-700">stdin</code> / <code className="text-sky-700">readLine()</code> in JS/TS)
                </label>
                <textarea
                  rows={2}
                  value={stdinInput}
                  onChange={(e) => setStdinInput(e.target.value)}
                  placeholder="Enter custom input lines..."
                  className="w-full rounded-lg border border-slate-200 bg-white p-2 font-mono text-xs outline-none focus:border-sky-400"
                />
              </div>
            )}

            {outputTab === 'mobile' ? (
              <div className="p-4">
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
            ) : lesson.runnerKind === 'sql' ? (
              <div className="space-y-2 p-4">
                {!runResult && (
                  <div className="text-[11px] font-semibold text-sky-700">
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
              <div className="grid gap-4 p-4 sm:grid-cols-2">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Your Output
                  </div>
                  {runResult ? (
                    <pre
                      className={`mt-1.5 min-h-[64px] whitespace-pre-wrap break-words rounded-xl border p-3 font-mono text-xs leading-relaxed ${
                        runResult.success
                          ? 'border-emerald-200 bg-emerald-50/40 text-slate-800'
                          : 'border-rose-200 bg-rose-50/50 text-rose-700'
                      }`}
                    >
                      {runResult.error ? runResult.error : runResult.output}
                    </pre>
                  ) : (
                    <div className="mt-1.5 flex min-h-[64px] items-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-3 text-xs text-slate-400">
                      Click &ldquo;Run Code&rdquo; or finish typing the ghost-code to see output.
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Expected Output
                  </div>
                  <pre className="mt-1.5 min-h-[64px] whitespace-pre-wrap break-words rounded-xl border border-sky-100 bg-sky-50/40 p-3 font-mono text-xs leading-relaxed text-slate-700">
                    {expectedOutput}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
