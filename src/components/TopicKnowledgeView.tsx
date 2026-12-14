import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Code2,
  Cpu,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  Trophy,
  XCircle
} from 'lucide-react';
import type { ConceptLesson, Track, UserProgress, WrongAnswerEntry } from '../types/curriculum';
import { runExerciseTestCases, type TestCaseResult } from '../utils/codeRunner';
import {
  resolveAssessments,
  resolveExamples,
  resolveExercises,
  resolveTopicExplanation,
  resolveTopicIntroduction
} from '../utils/lessonHelpers';
import { DsaVisualizer } from './DsaVisualizer';

export type KnowledgeTab = 'learn' | 'examples' | 'exercises' | 'quiz' | 'notes';

interface TopicKnowledgeViewProps {
  track: Track;
  lesson: ConceptLesson;
  allLessonsInTrack: ConceptLesson[];
  progress: UserProgress;
  onLoadCodeInEditor: (code: string, mode?: 'ghost' | 'free') => void;
  onSelectLesson: (lessonId: string) => void;
  onToggleCompleted: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onSaveNote: (lessonId: string, note: string) => void;
  onSaveQuizScore: (lessonId: string, score: number, total: number) => void;
  onRecordWrongAnswer?: (entry: WrongAnswerEntry) => void;
}

export const TopicKnowledgeView: React.FC<TopicKnowledgeViewProps> = ({
  track,
  lesson,
  allLessonsInTrack,
  progress,
  onLoadCodeInEditor,
  onSelectLesson,
  onToggleCompleted,
  onToggleBookmark,
  onSaveNote,
  onSaveQuizScore,
  onRecordWrongAnswer
}) => {
  const [tab, setTab] = useState<KnowledgeTab>('learn');
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [revealedPredictions, setRevealedPredictions] = useState<Record<string, boolean>>({});
  const [revealedErrors, setRevealedErrors] = useState<Record<string, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [blankInputs, setBlankInputs] = useState<Record<string, string>>({});
  const [blankChecked, setBlankChecked] = useState<Record<string, boolean>>({});
  const [multiPicked, setMultiPicked] = useState<Record<string, number[]>>({});
  const [multiChecked, setMultiChecked] = useState<Record<string, boolean>>({});
  const [exerciseCodes, setExerciseCodes] = useState<Record<string, string>>({});
  const [judgeResults, setJudgeResults] = useState<Record<string, TestCaseResult[]>>({});
  const [openJudges, setOpenJudges] = useState<Record<string, boolean>>({});

  const intro = resolveTopicIntroduction(lesson, track.shortName);
  const explanation = resolveTopicExplanation(lesson);
  const examples = resolveExamples(lesson);
  const practicePrograms = lesson.practicePrograms || [];
  const exercises = resolveExercises(lesson);
  const assessments = resolveAssessments(lesson);
  const hasPracticeContent = exercises.length + practicePrograms.length > 0;
  const hasQuizContent = Boolean(
    assessments &&
      (assessments.mcqs.length > 0 ||
        assessments.interviewQuestions.length > 0 ||
        assessments.outputPredictions.length > 0)
  );

  const isCompleted = Boolean(
    progress.completedLessons[lesson.id] || (progress.repsByLesson[lesson.id] || 0) >= 3
  );
  const isBookmarked = Boolean(progress.bookmarks[lesson.id]);
  const noteValue = progress.notesByLesson[lesson.id] || '';
  const savedQuiz = progress.quizScoresByLesson[lesson.id];

  const handleSelectMcq = (mcqId: string, optIdx: number) => {
    const next = { ...selectedAnswers, [mcqId]: optIdx };
    setSelectedAnswers(next);
    const targetQ = assessments?.mcqs.find((q) => q.id === mcqId);
    if (targetQ && optIdx !== targetQ.correctIndex && onRecordWrongAnswer) {
      onRecordWrongAnswer({
        questionId: targetQ.id,
        lessonId: lesson.id,
        trackId: track.id,
        question: targetQ.question,
        selectedOption: targetQ.options[optIdx],
        correctOption: targetQ.options[targetQ.correctIndex],
        explanation: targetQ.explanation
      });
    }
    if (assessments?.mcqs && assessments.mcqs.length > 0) {
      const answeredCount = assessments.mcqs.filter((q) => next[q.id] !== undefined).length;
      if (answeredCount === assessments.mcqs.length) {
        const correctCount = assessments.mcqs.filter(
          (q) => next[q.id] === q.correctIndex
        ).length;
        onSaveQuizScore(lesson.id, correctCount, assessments.mcqs.length);
      }
    }
  };

  const relatedLessons = allLessonsInTrack
    .filter(
      (l) =>
        l.id !== lesson.id &&
        (lesson.relatedTopicIds?.includes(l.id) || Math.abs(l.stepNumber - lesson.stepNumber) <= 2)
    )
    .slice(0, 4);

  return (
    <div className="min-w-0 w-full max-w-full space-y-4">
      <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {/* Header Metadata */}
        <div className="border-b border-slate-100 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700">
                Topic {lesson.stepNumber}
              </span>
              {lesson.chapterTitle && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                  {lesson.chapterTitle}
                </span>
              )}
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                {lesson.levelNumber ? `Level ${lesson.levelNumber}: ` : ''}
                {lesson.difficulty} &bull; ~{lesson.estimatedMinutes}m
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onToggleBookmark(lesson.id)}
                title="Bookmark topic"
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  isBookmarked
                    ? 'border-amber-200 bg-amber-50 text-amber-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`}
                />
                {isBookmarked ? 'Saved' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => onToggleCompleted(lesson.id)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  isCompleted
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </button>
            </div>
          </div>

          <h1 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            {lesson.title}
          </h1>
          <p className="mt-1 text-sm font-medium text-sky-700">{lesson.shortSummary}</p>

          {lesson.subtopics && lesson.subtopics.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {lesson.subtopics.map((sub) => (
                <span
                  key={sub}
                  className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                >
                  {sub}
                </span>
              ))}
            </div>
          )}

          {lesson.complexity && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-sky-100 bg-sky-50/70 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-800">
              <Cpu className="h-3.5 w-3.5 text-sky-600" />
              Time: {lesson.complexity.time} &bull; Space: {lesson.complexity.space}
            </div>
          )}
        </div>

        {/* Sub-Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50/80 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/60">
          {[
            { id: 'learn' as const, label: 'Learn', icon: BookOpen, disabled: false, title: 'Read lesson' },
            { id: 'examples' as const, label: `Examples (${examples.length})`, icon: Code2, disabled: examples.length === 0, title: examples.length === 0 ? 'No separate examples for this topic' : 'View code examples' },
            {
              id: 'exercises' as const,
              label: `Practice (${exercises.length + practicePrograms.length})`,
              icon: Terminal,
              disabled: !hasPracticeContent,
              title: hasPracticeContent ? 'Coding exercises and practice programs' : 'Use the right-hand workspace to practice this topic'
            },
            {
              id: 'quiz' as const,
              label: assessments ? `Quiz (${assessments.mcqs.length})` : 'Quiz (0)',
              icon: HelpCircle,
              disabled: !hasQuizContent,
              title: hasQuizContent ? 'Check your understanding with MCQs and interview prep' : 'Quiz questions are not added for this topic yet'
            },
            { id: 'notes' as const, label: 'Notes & Links', icon: FileText, disabled: false, title: 'Personal notes and related topics' }
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={item.disabled}
                title={item.title}
                onClick={() => !item.disabled && setTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  item.disabled
                    ? 'cursor-not-allowed opacity-45 text-slate-500 dark:text-slate-500'
                    : active
                    ? 'border border-sky-200 bg-white text-sky-700 shadow-2xs dark:border-sky-800 dark:bg-slate-900 dark:text-sky-300 cursor-pointer'
                    : 'text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: LEARN */}
        {tab === 'learn' && (
          <div className="space-y-4 p-5 text-sm leading-relaxed text-slate-600">
            <div className="grid gap-3 rounded-xl border border-sky-100 bg-sky-50/40 p-4 text-xs">
              <div>
                <span className="font-bold text-slate-900">What is it? </span>
                {intro.whatIsIt}
              </div>
              <div>
                <span className="font-bold text-slate-900">Why it matters: </span>
                {intro.whyImportant}
              </div>
              <div>
                <span className="font-bold text-slate-900">Where used: </span>
                {intro.whereUsed}
              </div>
              <div>
                <span className="font-bold text-slate-900">Prerequisites: </span>
                {intro.prerequisites.join(' • ')}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Explanation &amp; Mechanics
              </div>
              <p className="font-medium text-slate-800">{explanation.simpleDefinition}</p>
              {explanation.detailedExplanation.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <p className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                <span className="font-bold text-slate-900">How it works: </span>
                {explanation.howItWorks}
              </p>
            </div>

            <div>
              <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Syntax Reference
              </div>
              <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-3.5 font-mono text-xs leading-relaxed text-sky-100">
                {explanation.syntax}
              </pre>
            </div>

            <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-800">
                <Lightbulb className="h-3.5 w-3.5" />
                Important Rules &amp; Key Takeaways
              </div>
              <ul className="mt-2 space-y-1.5">
                {explanation.importantRules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {explanation.commonMistakes && explanation.commonMistakes.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Common Mistakes &amp; How to Fix Them
                </div>
                <ul className="mt-2 space-y-1.5">
                  {explanation.commonMistakes.map((item) => (
                    <li key={item} className="text-xs text-slate-700 dark:text-slate-200">
                      &bull; {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {explanation.terminology.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Terminology
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {explanation.terminology.map((t) => (
                    <div
                      key={t.term}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs"
                    >
                      <div className="font-bold text-slate-900">{t.term}</div>
                      <div className="mt-0.5 text-slate-600">{t.definition}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: EXAMPLES */}
        {tab === 'examples' && (
          <div className="space-y-4 p-5">
            {examples.map((ex) => (
              <div
                key={ex.id}
                className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800">
                      {ex.level}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">{ex.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLoadCodeInEditor(ex.code, 'free')}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-sky-700 cursor-pointer"
                  >
                    <Play className="h-3 w-3 fill-white" />
                    Load in Editor
                  </button>
                </div>

                <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs text-slate-800">
                  {ex.code}
                </pre>

                <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 px-3 py-2 font-mono text-xs text-emerald-900">
                  <span className="block font-sans text-[10px] font-bold uppercase text-emerald-700">
                    Expected Output
                  </span>
                  {ex.expectedOutput}
                </div>

                {ex.lineByLine.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-slate-700">Line-by-Line:</div>
                    {ex.lineByLine.map((lbl, idx) => (
                      <div key={idx} className="text-xs text-slate-600">
                        <code className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] text-sky-800">
                          {lbl.line}
                        </code>{' '}
                        &mdash; {lbl.explanation}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: PRACTICE PROGRAMS & EXERCISES */}
        {tab === 'exercises' && (
          <div className="space-y-5 p-5">
            {practicePrograms.length > 0 && (
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Practice Programs ({practicePrograms.length})
                </div>
                {practicePrograms.map((pp) => (
                  <div
                    key={pp.id}
                    className="space-y-2.5 rounded-xl border border-sky-200 bg-sky-50/30 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800">
                          {pp.difficulty}
                        </span>
                        <h3 className="mt-1 text-sm font-bold text-slate-900">{pp.title}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onLoadCodeInEditor(pp.code, 'ghost')}
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-sky-700 cursor-pointer"
                      >
                        <Play className="h-3 w-3 fill-white" />
                        Practice in Ghost-Code
                      </button>
                    </div>
                    <p className="text-xs text-slate-700">{pp.problem}</p>
                    <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs text-slate-800">
                      {pp.code}
                    </pre>
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 px-3 py-2 font-mono text-[11px] text-emerald-900">
                      Output: {pp.expectedOutput}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {exercises.length === 0 && practicePrograms.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600">
                Practice the reference code on the right workspace in Ghost-Code or Free-Code Recall mode, or modify inputs and click Run Code to test your own variations!
              </div>
            ) : (
              exercises.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Coding Challenges ({exercises.length})
                  </div>
                  {exercises.map((ex) => {
                    const showHint = Boolean(revealedHints[ex.id]);
                    const showSol = Boolean(revealedSolutions[ex.id]);
                    return (
                      <div
                        key={ex.id}
                        className="space-y-3 rounded-xl border border-slate-200 bg-white p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-700">
                              {ex.difficulty}
                            </span>
                            <h3 className="mt-1 text-sm font-bold text-slate-900">{ex.title}</h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => onLoadCodeInEditor(ex.starterCode, 'free')}
                            className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-sky-700 cursor-pointer"
                          >
                            <Play className="h-3 w-3 fill-white" />
                            Solve in Editor
                          </button>
                        </div>

                        <p className="text-xs leading-relaxed text-slate-700">{ex.question}</p>

                        <ul className="space-y-1 text-xs text-slate-600">
                          {ex.requirements.map((r) => (
                            <li key={r}>&bull; {r}</li>
                          ))}
                        </ul>

                        {ex.testCases.length > 0 && (
                          <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                            <div className="mb-1 font-bold text-slate-700">Sample Test Case:</div>
                            <div className="font-mono text-[11px] text-slate-600">
                              Expected: {ex.testCases[0].expectedOutput}
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenJudges((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                          >
                            <Play className="h-3 w-3 fill-white" />
                            {openJudges[ex.id] ? 'Hide Judge' : 'Judge Test Cases'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedHints((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                            }
                            className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800 cursor-pointer"
                          >
                            {showHint ? 'Hide Hint' : 'Show Hint'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedSolutions((prev) => ({
                                ...prev,
                                [ex.id]: !prev[ex.id]
                              }))
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700 cursor-pointer"
                          >
                            {showSol ? (
                              <EyeOff className="h-3 w-3" />
                            ) : (
                              <Eye className="h-3 w-3" />
                            )}
                            {showSol ? 'Hide Solution' : 'Reveal Solution'}
                          </button>
                        </div>

                        {openJudges[ex.id] && (
                          <div className="space-y-2.5 rounded-xl border border-sky-200 bg-sky-50/40 p-3 dark:border-sky-800 dark:bg-sky-950/30">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                                Practice Judge ({ex.testCases.length} test cases{ex.constraints ? ` • ${ex.constraints}` : ''})
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const draft = exerciseCodes[ex.id] ?? ex.starterCode;
                                  const results = runExerciseTestCases(
                                    draft,
                                    lesson.languageLabel,
                                    ex.testCases,
                                    ex.solutionCode
                                  );
                                  setJudgeResults((prev) => ({ ...prev, [ex.id]: results }));
                                }}
                                className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-sky-700 cursor-pointer"
                              >
                                <Play className="h-3 w-3 fill-white" />
                                Submit &amp; Judge
                              </button>
                            </div>
                            <textarea
                              rows={6}
                              value={exerciseCodes[ex.id] ?? ex.starterCode}
                              onChange={(e) =>
                                setExerciseCodes((prev) => ({ ...prev, [ex.id]: e.target.value }))
                              }
                              aria-label={`Code editor for ${ex.title}`}
                              className="w-full rounded-lg border border-slate-200 bg-white p-2.5 font-mono text-xs text-slate-800 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                            />
                            {judgeResults[ex.id] && (
                              <div className="space-y-1.5">
                                {judgeResults[ex.id].map((tc, tcIdx) => (
                                  <div
                                    key={tcIdx}
                                    className={`rounded-lg border px-2.5 py-2 text-[11px] ${
                                      tc.passed
                                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                                        : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between font-bold">
                                      <span className="inline-flex items-center gap-1">
                                        {tc.passed ? (
                                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                                        ) : (
                                          <XCircle className="h-3.5 w-3.5 text-rose-600" />
                                        )}
                                        Test Case {tcIdx + 1} {tcIdx > 0 ? '(Hidden)' : '(Sample)'}:{' '}
                                        {tc.passed ? 'Passed' : 'Failed'}
                                      </span>
                                    </div>
                                    <div className="mt-1 font-mono text-[10px] opacity-90">
                                      Input: {tc.input || '(none)'} | Expected: {tc.expectedOutput} | Actual:{' '}
                                      {tc.actualOutput}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {showHint && (
                          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-xs text-amber-900">
                            Hint: {ex.hint}
                          </div>
                        )}

                        {showSol && (
                          <div className="space-y-2 rounded-lg border border-emerald-200 bg-emerald-50/40 p-3">
                            <pre className="overflow-x-auto font-mono text-xs text-slate-800">
                              {ex.solutionCode}
                            </pre>
                            <div className="text-xs text-emerald-900">{ex.solutionExplanation}</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )
            )}
          </div>
        )}

        {/* TAB 4: QUIZ & INTERVIEW */}
        {tab === 'quiz' && (
          <div className="space-y-5 p-5">
            {!assessments ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-300">
                Quiz questions are not added for this topic yet. Use the Code Workspace on the right to practice from memory.
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-700 dark:bg-slate-800/60">
                  <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-100">
                    <Trophy className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    {savedQuiz ? (
                      <span>
                        Saved Quiz Score: {savedQuiz.score} / {savedQuiz.total} (
                        {Math.round((savedQuiz.score / Math.max(1, savedQuiz.total)) * 100)}%)
                      </span>
                    ) : (
                      <span>
                        Answer all {assessments.mcqs.length} MCQs to save your score
                      </span>
                    )}
                  </div>
                  {Object.keys(selectedAnswers).length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedAnswers({})}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Retry Quiz
                    </button>
                  )}
                </div>

                {/* Single-Choice MCQs */}
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Multiple Choice Questions ({assessments.mcqs.length})
                  </div>
                  {assessments.mcqs.map((q, qIdx) => {
                    const picked = selectedAnswers[q.id];
                    const hasPicked = picked !== undefined;
                    return (
                      <div
                        key={q.id}
                        className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                      >
                        <div className="text-xs font-bold text-slate-900">
                          {qIdx + 1}. {q.question}
                        </div>
                        <div className="space-y-1.5">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            const isCorrect = q.correctIndex === optIdx;
                            let style =
                              'border-slate-200 bg-white text-slate-700 hover:border-sky-300';
                            if (hasPicked) {
                              if (isCorrect)
                                style =
                                  'border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold';
                              else if (isSelected)
                                style = 'border-rose-300 bg-rose-50 text-rose-800';
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => handleSelectMcq(q.id, optIdx)}
                                className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition cursor-pointer ${style}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {hasPicked && (
                          <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] text-slate-600">
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Multi-Select MCQs */}
                {assessments.multiSelectMcqs && assessments.multiSelectMcqs.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Multiple Correct Answers
                    </div>
                    {assessments.multiSelectMcqs.map((mq) => {
                      const picked = multiPicked[mq.id] || [];
                      const checked = Boolean(multiChecked[mq.id]);
                      return (
                        <div key={mq.id} className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5">
                          <div className="text-xs font-bold text-slate-900">{mq.question}</div>
                          <div className="space-y-1">
                            {mq.options.map((opt, oIdx) => {
                              const active = picked.includes(oIdx);
                              const isRight = mq.correctIndices.includes(oIdx);
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() =>
                                    setMultiPicked((prev) => ({
                                      ...prev,
                                      [mq.id]: active
                                        ? picked.filter((x) => x !== oIdx)
                                        : [...picked, oIdx]
                                    }))
                                  }
                                  className={`w-full rounded-lg border px-3 py-1.5 text-left text-xs cursor-pointer ${
                                    checked
                                      ? isRight
                                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold'
                                        : active
                                        ? 'border-rose-300 bg-rose-50 text-rose-800'
                                        : 'border-slate-200 bg-white text-slate-600'
                                      : active
                                      ? 'border-sky-400 bg-sky-50 text-sky-900 font-semibold'
                                      : 'border-slate-200 bg-slate-50 text-slate-700'
                                  }`}
                                >
                                  [{active ? 'x' : ' '}] {opt}
                                </button>
                              );
                            })}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setMultiChecked((prev) => ({ ...prev, [mq.id]: true }))
                            }
                            className="rounded-lg bg-sky-600 px-3 py-1 text-[11px] font-semibold text-white cursor-pointer"
                          >
                            Check Answer
                          </button>
                          {checked && (
                            <div className="text-[11px] text-slate-600">{mq.explanation}</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* True / False */}
                {assessments.trueFalse && assessments.trueFalse.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      True or False
                    </div>
                    {assessments.trueFalse.map((tf) => {
                      const picked = tfAnswers[tf.id];
                      const answered = picked !== undefined;
                      return (
                        <div key={tf.id} className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 text-xs">
                          <div className="font-semibold text-slate-900">{tf.statement}</div>
                          <div className="flex gap-2">
                            {[true, false].map((val) => (
                              <button
                                key={String(val)}
                                type="button"
                                onClick={() => setTfAnswers((p) => ({ ...p, [tf.id]: val }))}
                                className={`rounded-lg border px-3 py-1 font-semibold cursor-pointer ${
                                  answered && val === tf.isTrue
                                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                    : answered && picked === val
                                    ? 'border-rose-300 bg-rose-50 text-rose-800'
                                    : 'border-slate-200 bg-slate-50 text-slate-700'
                                }`}
                              >
                                {val ? 'True' : 'False'}
                              </button>
                            ))}
                          </div>
                          {answered && <div className="text-[11px] text-slate-600">{tf.explanation}</div>}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Fill in the Blanks */}
                {assessments.fillInBlanks && assessments.fillInBlanks.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Fill in the Blanks
                    </div>
                    {assessments.fillInBlanks.map((fb) => {
                      const val = blankInputs[fb.id] || '';
                      const checked = Boolean(blankChecked[fb.id]);
                      const correct = val.trim().toLowerCase() === fb.answer.toLowerCase();
                      return (
                        <div key={fb.id} className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 text-xs">
                          <div className="font-semibold text-slate-900">{fb.promptWithBlank}</div>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={val}
                              onChange={(e) => setBlankInputs((p) => ({ ...p, [fb.id]: e.target.value }))}
                              placeholder="Type missing keyword..."
                              className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => setBlankChecked((p) => ({ ...p, [fb.id]: true }))}
                              className="rounded-lg bg-sky-600 px-3 py-1 font-semibold text-white cursor-pointer"
                            >
                              Check
                            </button>
                          </div>
                          {checked && (
                            <div className={`text-[11px] font-medium ${correct ? 'text-emerald-700' : 'text-rose-700'}`}>
                              {correct ? 'Correct! ' : `Answer: ${fb.answer}. `}
                              {fb.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Output Prediction */}
                {assessments.outputPredictions.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Output Prediction ({assessments.outputPredictions.length})
                    </div>
                    {assessments.outputPredictions.map((op) => {
                      const shown = Boolean(revealedPredictions[op.id]);
                      return (
                        <div
                          key={op.id}
                          className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5"
                        >
                          <pre className="overflow-x-auto rounded-lg bg-slate-900 p-2.5 font-mono text-xs text-sky-100">
                            {op.code}
                          </pre>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedPredictions((p) => ({ ...p, [op.id]: !p[op.id] }))
                            }
                            className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700 cursor-pointer"
                          >
                            {shown ? 'Hide Answer' : 'Predict & Reveal Output'}
                          </button>
                          {shown && (
                            <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-2.5 text-xs">
                              <div className="font-mono font-bold text-emerald-900">
                                {op.expectedOutput}
                              </div>
                              <div className="mt-1 text-slate-600">{op.explanation}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Find the Error */}
                {assessments.findErrors.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Find the Bug ({assessments.findErrors.length})
                    </div>
                    {assessments.findErrors.map((fe) => {
                      const shown = Boolean(revealedErrors[fe.id]);
                      return (
                        <div
                          key={fe.id}
                          className="space-y-2 rounded-xl border border-rose-200/70 bg-rose-50/20 p-3.5"
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-rose-700">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Spot &amp; Fix the Error
                          </div>
                          <pre className="overflow-x-auto rounded-lg border border-rose-200 bg-white p-2.5 font-mono text-xs text-rose-900">
                            {fe.buggyCode}
                          </pre>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedErrors((p) => ({ ...p, [fe.id]: !p[fe.id] }))
                            }
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 cursor-pointer"
                          >
                            {shown ? 'Hide Fix' : 'Reveal Bug & Fix'}
                          </button>
                          {shown && (
                            <div className="space-y-1.5 rounded-lg border border-emerald-200 bg-emerald-50/50 p-2.5 text-xs">
                              <div className="font-semibold text-slate-800">
                                {fe.errorDescription}
                              </div>
                              <pre className="overflow-x-auto font-mono text-[11px] text-emerald-900">
                                {fe.fixedCode}
                              </pre>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Long & Interview Questions */}
                {assessments.longAnswers && assessments.longAnswers.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Deep Theory / Long Answers
                    </div>
                    {assessments.longAnswers.map((la, idx) => (
                      <div key={idx} className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3.5 text-xs">
                        <div className="font-bold text-slate-900">{la.question}</div>
                        <div className="text-slate-600">{la.sampleAnswer}</div>
                      </div>
                    ))}
                  </div>
                )}

                {assessments.interviewQuestions.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Interview Questions
                    </div>
                    {assessments.interviewQuestions.map((iq, idx) => (
                      <div
                        key={idx}
                        className="space-y-1 rounded-xl border border-sky-100 bg-sky-50/50 p-3.5 text-xs"
                      >
                        <div className="font-bold text-slate-900">{iq.question}</div>
                        <div className="text-slate-600">{iq.answer}</div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 5: NOTES & RELATED */}
        {tab === 'notes' && (
          <div className="space-y-4 p-5">
            <div className="rounded-xl border border-sky-100 bg-sky-50/40 p-4 dark:border-slate-700 dark:bg-slate-800/50">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                Quick Revision Notes
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-800 dark:text-slate-100">
                {lesson.shortSummary}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {lesson.keyTakeaways.map((note) => (
                  <li key={note}>&bull; {note}</li>
                ))}
              </ul>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-200">
                Personal Study Notes for {lesson.title} (Auto-saved locally)
              </label>
              <textarea
                rows={6}
                value={noteValue}
                onChange={(e) => onSaveNote(lesson.id, e.target.value)}
                placeholder="Write key syntax reminders, edge cases, or interview notes here..."
                className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            {relatedLessons.length > 0 && (
              <div>
                <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Related &amp; Recommended Next Topics
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {relatedLessons.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectLesson(rel.id)}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-sky-300 hover:bg-sky-50/50 cursor-pointer"
                    >
                      <div className="text-[11px] font-bold text-sky-700">
                        Topic {rel.stepNumber}
                      </div>
                      <div className="text-xs font-bold text-slate-900">{rel.title}</div>
                      <div className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">
                        {rel.shortSummary}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {lesson.visualizer && lesson.visualizer !== 'none' && (
        <DsaVisualizer type={lesson.visualizer} />
      )}
    </div>
  );
};
