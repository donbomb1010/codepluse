import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Code2,
  Filter,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  Trophy
} from 'lucide-react';
import { getAllLessonsInTrack } from '../data/tracks';
import type {
  CodingExerciseItem,
  ConceptLesson,
  PracticeProgramItem,
  Track,
  UserProgress
} from '../types/curriculum';
import {
  isLiveBrowserLanguage,
  runExerciseTestCases,
  type TestCaseResult
} from '../utils/codeRunner';
import { useDocumentMeta } from '../utils/seo';
import { CP_BADGE, CP_BTN, CP_CARD, CP_INPUT } from '../styles/designSystem';
import { LanguageLogo } from './LanguageLogo';

interface PracticePageProps {
  tracks: Track[];
  progress: UserProgress;
}

type PracticeDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

interface ExerciseEntry {
  track: Track;
  lesson: ConceptLesson;
  exercise: CodingExerciseItem;
  solved: boolean;
}

interface ProgramEntry {
  track: Track;
  lesson: ConceptLesson;
  program: PracticeProgramItem;
}

export const PracticePage: React.FC<PracticePageProps> = ({ tracks, progress }) => {
  const [activeTab, setActiveTab] = useState<'problems' | 'programs'>('problems');
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | PracticeDifficulty>('all');
  const [trackFilter, setTrackFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'solved' | 'todo'>('all');

  const [activeExerciseId, setActiveExerciseId] = useState<string | null>(null);
  const [draftCode, setDraftCode] = useState('');
  const [judgeResults, setJudgeResults] = useState<TestCaseResult[] | null>(null);

  useDocumentMeta({
    title: 'Coding Practice & Judged Problems — CodePulse',
    description:
      'Solve judged programming exercises and guided practice programs across Data Structures, Algorithms, Python, JavaScript, Java, C++, SQL, and all 68 tracks.',
    path: '/practice'
  });

  const { allExercises, allPrograms, trackOptions } = useMemo(() => {
    const exercises: ExerciseEntry[] = [];
    const programs: ProgramEntry[] = [];
    const trackMap = new Map<string, Track>();

    for (const track of tracks) {
      const lessons = getAllLessonsInTrack(track);
      for (const lesson of lessons) {
        const solved =
          Boolean(progress.completedLessons[lesson.id]) ||
          (progress.repsByLesson[lesson.id] || 0) >= 3;

        for (const ex of lesson.exercises || []) {
          exercises.push({ track, lesson, exercise: ex, solved });
          trackMap.set(track.id, track);
        }
        for (const prog of lesson.practicePrograms || []) {
          programs.push({ track, lesson, program: prog });
          trackMap.set(track.id, track);
        }
      }
    }

    return {
      allExercises: exercises,
      allPrograms: programs,
      trackOptions: Array.from(trackMap.values()).sort((a, b) => a.name.localeCompare(b.name))
    };
  }, [tracks, progress.completedLessons, progress.repsByLesson]);

  const filteredExercises = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allExercises.filter(({ track, lesson, exercise, solved }) => {
      if (difficultyFilter !== 'all' && exercise.difficulty !== difficultyFilter) return false;
      if (trackFilter !== 'all' && track.id !== trackFilter) return false;
      if (statusFilter === 'solved' && !solved) return false;
      if (statusFilter === 'todo' && solved) return false;
      if (!q) return true;
      return (
        exercise.title.toLowerCase().includes(q) ||
        exercise.question.toLowerCase().includes(q) ||
        track.name.toLowerCase().includes(q) ||
        lesson.title.toLowerCase().includes(q)
      );
    });
  }, [allExercises, search, difficultyFilter, trackFilter, statusFilter]);

  const filteredPrograms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allPrograms.filter(({ track, lesson, program }) => {
      if (difficultyFilter !== 'all' && program.difficulty !== difficultyFilter) return false;
      if (trackFilter !== 'all' && track.id !== trackFilter) return false;
      if (!q) return true;
      return (
        program.title.toLowerCase().includes(q) ||
        program.problem.toLowerCase().includes(q) ||
        track.name.toLowerCase().includes(q) ||
        lesson.title.toLowerCase().includes(q)
      );
    });
  }, [allPrograms, search, difficultyFilter, trackFilter]);

  const openQuickJudge = (entry: ExerciseEntry) => {
    if (activeExerciseId === entry.exercise.id) {
      setActiveExerciseId(null);
      setJudgeResults(null);
      return;
    }
    setActiveExerciseId(entry.exercise.id);
    setDraftCode(entry.exercise.starterCode || entry.lesson.code);
    setJudgeResults(null);
  };

  const handleRunQuickJudge = (entry: ExerciseEntry) => {
    const tests = entry.exercise.testCases || [];
    if (tests.length === 0) {
      setJudgeResults([
        {
          index: 0,
          input: '(none)',
          expectedOutput: entry.lesson.expectedOutput,
          actualOutput: 'Open full workspace to run topic validation.',
          passed: false
        }
      ]);
      return;
    }
    const res = runExerciseTestCases(
      draftCode,
      entry.lesson.languageLabel,
      tests,
      entry.exercise.solutionCode
    );
    setJudgeResults(res);
  };

  const solvedCount = useMemo(
    () => allExercises.filter((item) => item.solved).length,
    [allExercises]
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      {/* Header */}
      <section className={`${CP_CARD} p-6 sm:p-7`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className={CP_BADGE.brand}>
              <Terminal className="h-3.5 w-3.5" />
              Practice &amp; Judged Problem Bank
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Hands-On Coding Challenges
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {allExercises.length} judged coding exercises and {allPrograms.length} guided programs
              across {trackOptions.length} tracks. Run JavaScript/DSA problems live against test
              cases right here or launch any language workspace.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/70">
            <Trophy className="h-5 w-5 text-amber-500" />
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Problems Solved
              </div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                {solvedCount} / {allExercises.length}
              </div>
            </div>
          </div>
        </div>

        {/* Mode Tabs & Filter Bar */}
        <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('problems')}
              className={activeTab === 'problems' ? `${CP_BTN.primary} py-2 text-xs` : `${CP_BTN.secondary} py-2 text-xs`}
            >
              <Code2 className="h-3.5 w-3.5" />
              Judged Exercises ({allExercises.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('programs')}
              className={activeTab === 'programs' ? `${CP_BTN.primary} py-2 text-xs` : `${CP_BTN.secondary} py-2 text-xs`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Practice Programs ({allPrograms.length})
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search problems or topics..."
                aria-label="Search practice problems"
                className={`${CP_INPUT} pl-9`}
              />
            </div>

            <select
              value={trackFilter}
              onChange={(e) => setTrackFilter(e.target.value)}
              aria-label="Filter by track"
              className={CP_INPUT}
            >
              <option value="all">All Tracks ({trackOptions.length})</option>
              {trackOptions.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as 'all' | PracticeDifficulty)}
              aria-label="Filter by difficulty"
              className={CP_INPUT}
            >
              <option value="all">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            {activeTab === 'problems' ? (
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | 'solved' | 'todo')}
                aria-label="Filter by completion status"
                className={CP_INPUT}
              >
                <option value="all">All Statuses</option>
                <option value="todo">Unsolved Only</option>
                <option value="solved">Completed Topics</option>
              </select>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setDifficultyFilter('all');
                  setTrackFilter('all');
                  setStatusFilter('all');
                }}
                className={CP_BTN.secondary}
              >
                <Filter className="h-4 w-4" />
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      {activeTab === 'problems' ? (
        filteredExercises.length === 0 ? (
          <div className={`${CP_CARD} p-10 text-center`}>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              No coding exercises match your current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setDifficultyFilter('all');
                setTrackFilter('all');
                setStatusFilter('all');
              }}
              className={`mt-4 ${CP_BTN.primary} py-2 text-xs`}
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredExercises.map((entry) => {
              const { track, lesson, exercise, solved } = entry;
              const isOpen = activeExerciseId === exercise.id;
              const liveRunnable = isLiveBrowserLanguage(lesson.languageLabel);

              return (
                <article key={exercise.id} className={`${CP_CARD} p-5`}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3.5">
                      <LanguageLogo trackId={track.id} className="h-10 w-10 shrink-0 p-1.5" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                            {track.shortName}
                          </span>
                          <span
                            className={
                              exercise.difficulty === 'Beginner'
                                ? CP_BADGE.success
                                : exercise.difficulty === 'Intermediate'
                                ? CP_BADGE.warning
                                : CP_BADGE.neutral
                            }
                          >
                            {exercise.difficulty}
                          </span>
                          {liveRunnable && (
                            <span className={CP_BADGE.brand}>Live Browser Judge</span>
                          )}
                          {solved && (
                            <span className={CP_BADGE.success}>
                              <CheckCircle2 className="h-3 w-3" />
                              Topic Mastered
                            </span>
                          )}
                        </div>
                        <h2 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
                          {exercise.title}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {exercise.question}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openQuickJudge(entry)}
                        className={`${CP_BTN.secondary} py-2 text-xs`}
                      >
                        <Play className="h-3.5 w-3.5 text-sky-600" />
                        {isOpen ? 'Close Runner' : 'Quick Solve'}
                      </button>
                      <Link
                        to={`/tracks/${track.id}/${lesson.id}`}
                        className={`${CP_BTN.primary} py-2 text-xs`}
                      >
                        Full Workspace &rarr;
                      </Link>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                          {liveRunnable
                            ? `${lesson.languageLabel} Test Runner (${exercise.testCases?.length || 0} test cases)`
                            : `Draft Editor (${lesson.languageLabel} — open full workspace for guided rep validation)`}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setDraftCode(exercise.starterCode || lesson.code);
                              setJudgeResults(null);
                            }}
                            className={CP_BTN.ghost}
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Reset Starter
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRunQuickJudge(entry)}
                            className={`${CP_BTN.primary} py-2 text-xs`}
                          >
                            <Play className="h-3.5 w-3.5" />
                            Run Test Cases
                          </button>
                        </div>
                      </div>

                      <textarea
                        rows={7}
                        value={draftCode}
                        onChange={(e) => setDraftCode(e.target.value)}
                        spellCheck={false}
                        aria-label={`Code editor for ${exercise.title}`}
                        className="w-full rounded-xl border border-slate-300 bg-slate-950 p-3 font-mono text-xs text-slate-100 focus:border-sky-500 focus:outline-none dark:border-slate-700"
                      />

                      {judgeResults && (
                        <div className="space-y-2">
                          {judgeResults.map((res, idx) => (
                            <div
                              key={idx}
                              className={`rounded-xl border px-3 py-2 text-xs ${
                                res.passed
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                  : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                              }`}
                            >
                              <div className="font-bold">
                                Case {idx + 1}: {res.passed ? 'PASSED' : 'FAILED'}
                              </div>
                              <div className="mt-1 grid gap-2 font-mono text-[11px] sm:grid-cols-3">
                                <div className="truncate">Input: {res.input}</div>
                                <div className="truncate">Expected: {res.expectedOutput}</div>
                                <div className="truncate">Output: {res.actualOutput}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )
      ) : filteredPrograms.length === 0 ? (
        <div className={`${CP_CARD} p-10 text-center text-sm text-slate-600 dark:text-slate-300`}>
          No practice programs match your current filters.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredPrograms.map(({ track, lesson, program }) => (
            <article key={program.id} className={`${CP_CARD} flex flex-col justify-between p-5`}>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <LanguageLogo trackId={track.id} className="h-8 w-8 p-1" />
                    <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                      {track.shortName} &bull; {lesson.title}
                    </span>
                  </div>
                  <span className={CP_BADGE.neutral}>{program.difficulty}</span>
                </div>
                <h2 className="mt-2.5 text-base font-extrabold text-slate-900 dark:text-white">
                  {program.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {program.problem}
                </p>
                {program.expectedOutput && (
                  <pre className="mt-3 max-w-full overflow-x-auto rounded-lg bg-slate-950 px-3 py-2 font-mono text-[11px] text-emerald-300">
                    Output: {program.expectedOutput}
                  </pre>
                )}
              </div>

              <div className="mt-4 flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                <Link
                  to={`/tracks/${track.id}/${lesson.id}`}
                  className={`${CP_BTN.primary} py-2 text-xs`}
                >
                  Practice in Workspace &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
