import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Cpu,
  FolderGit2,
  HelpCircle,
  Play,
  RotateCcw
} from 'lucide-react';
import { getAllLessonsInTrack } from '../data/tracks';
import type { McqItem, Track, UserProgress } from '../types/curriculum';
import { LanguageLogo } from './LanguageLogo';

interface TrackDetailViewProps {
  track: Track;
  progress: UserProgress;
  onBack: () => void;
  onSelectLesson: (lessonId: string) => void;
  onResolveWrongAnswer?: (questionId: string) => void;
}

const DIFFICULTY_STYLES: Record<string, string> = {
  Beginner: 'bg-sky-50 text-sky-700 border-sky-200',
  Elementary: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  Intermediate: 'bg-slate-100 text-slate-700 border-slate-200',
  Advanced: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Expert: 'bg-slate-900 text-white border-slate-900'
};

export const TrackDetailView: React.FC<TrackDetailViewProps> = ({
  track,
  progress,
  onBack,
  onSelectLesson,
  onResolveWrongAnswer
}) => {
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [selectedTestAnswers, setSelectedTestAnswers] = useState<Record<string, number>>({});
  const wrongAnswersForTrack = Object.values(progress.wrongAnswers || {}).filter(
    (w) => w.trackId === track.id
  );

  const allLessons = getAllLessonsInTrack(track);
  const completedCount = allLessons.filter(
    (l) => Boolean(progress.completedLessons[l.id]) || (progress.repsByLesson[l.id] || 0) >= 3
  ).length;
  const pct = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0;

  const nextLesson =
    allLessons.find(
      (l) => !progress.completedLessons[l.id] && (progress.repsByLesson[l.id] || 0) < 3
    ) || allLessons[0];

  const renderAssessmentBlock = (title: string, items: McqItem[]) => (
    <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/40 p-4 space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800">
        <HelpCircle className="h-4 w-4" />
        {title}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((q, idx) => {
          const picked = selectedTestAnswers[q.id];
          const hasPicked = picked !== undefined;
          return (
            <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
              <div className="text-xs font-bold text-slate-900">
                {idx + 1}. {q.question}
              </div>
              <div className="space-y-1">
                {q.options.map((opt, oIdx) => {
                  let cls = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300';
                  if (hasPicked) {
                    if (oIdx === q.correctIndex) cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold';
                    else if (oIdx === picked) cls = 'border-rose-300 bg-rose-50 text-rose-800';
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
                <div className="text-[11px] text-slate-600">{q.explanation}</div>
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
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Languages &amp; Tracks
        </button>

        <button
          type="button"
          onClick={() => setBookmarksOnly((b) => !b)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
            bookmarksOnly
              ? 'border-amber-300 bg-amber-50 text-amber-800'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${bookmarksOnly ? 'fill-amber-500 text-amber-500' : ''}`} />
          {bookmarksOnly ? 'Showing Saved Topics' : 'Filter Bookmarked'}
        </button>
      </div>

      {/* Course Overview Card */}
      <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <LanguageLogo trackId={track.id} className="h-16 w-16 shrink-0 p-2.5" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-700">
                  {track.badge}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {track.modules.length} Modules &bull; {allLessons.length} Topics
                </span>
              </div>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {track.courseTitle || track.name}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                {track.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:min-w-[240px]">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-500">Course Progress</span>
              <span className="text-sky-700">
                {completedCount}/{allLessons.length} ({pct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-sky-600 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            {nextLesson && (
              <button
                type="button"
                onClick={() => onSelectLesson(nextLesson.id)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-white" />
                {completedCount > 0 ? `Continue: Topic ${nextLesson.stepNumber}` : 'Start Topic 1'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Curriculum Modules & Chapters */}
      <div className="mt-8 space-y-8">
        {track.modules.map((mod, mIdx) => {
          const visibleLessons = bookmarksOnly
            ? mod.lessons.filter((l) => progress.bookmarks[l.id])
            : mod.lessons;

          if (bookmarksOnly && visibleLessons.length === 0) return null;

          return (
            <section key={mod.id} className="space-y-3">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{mod.title}</h2>
                  <p className="text-sm text-slate-500">{mod.description}</p>
                </div>
                <span className="text-xs font-semibold text-sky-700">
                  Module {mIdx + 1} of {track.modules.length}
                </span>
              </div>

              <div className="grid gap-3">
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
                      className={`group flex flex-col gap-4 rounded-xl border p-4 transition sm:flex-row sm:items-center sm:justify-between sm:p-5 cursor-pointer ${
                        isCompleted
                          ? 'border-emerald-200 bg-emerald-50/20 hover:border-emerald-300'
                          : 'border-slate-200 bg-white hover:border-sky-300 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                            isCompleted
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'border border-sky-200 bg-sky-50 text-sky-700'
                          }`}
                        >
                          {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : lesson.stepNumber}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                              {lesson.title}
                            </h3>
                            <span
                              className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                                DIFFICULTY_STYLES[lesson.difficulty] || DIFFICULTY_STYLES.Beginner
                              }`}
                            >
                              {lesson.difficulty}
                            </span>
                            {isBookmarked && (
                              <Bookmark className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                            )}
                            {lesson.assessments && (
                              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                                {lesson.assessments.mcqs.length} MCQs
                              </span>
                            )}
                            {(lesson.previewKind === 'mobile-html' ||
                              lesson.previewKind === 'mobile-css' ||
                              lesson.previewKind === 'mobile-flutter' ||
                              lesson.previewKind === 'mobile-rn') && (
                              <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700">
                                Mobile Live UI
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm text-slate-600">{lesson.shortSummary}</p>

                          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-slate-400" />~{lesson.estimatedMinutes} min
                            </span>
                            {lesson.complexity && (
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-600">
                                <Cpu className="h-3.5 w-3.5 text-sky-600" />
                                {lesson.complexity.time}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0">
                        <div className="flex flex-col items-start sm:items-end">
                          <div className="flex items-center gap-1.5">
                            {[1, 2, 3].map((dot) => (
                              <span
                                key={dot}
                                className={`h-2 w-5 rounded-full ${
                                  reps >= dot
                                    ? isCompleted
                                      ? 'bg-emerald-500'
                                      : 'bg-sky-500'
                                    : 'bg-slate-200'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="mt-1 text-[11px] font-semibold text-slate-500">
                            {Math.min(reps, 3)}/3 reps
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700 transition group-hover:bg-sky-600 group-hover:text-white">
                          Open
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {mod.chapterTest && mod.chapterTest.length > 0 &&
                renderAssessmentBlock(`${mod.title} — Chapter Test`, mod.chapterTest)}
            </section>
          );
        })}

        {track.finalAssessment && track.finalAssessment.length > 0 &&
          renderAssessmentBlock(`${track.shortName} — Final Course Assessment`, track.finalAssessment)}

        {/* Course Projects */}
        {track.projects && track.projects.length > 0 && (
          <section className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <FolderGit2 className="h-5 w-5 text-sky-600" />
              Real-World Projects ({track.projects.length})
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {track.projects.map((proj) => (
                <div key={proj.id} className="rounded-2xl border border-sky-200 bg-white p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700">
                      {proj.difficulty} Project
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {proj.languageLabel}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{proj.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-600">{proj.overview}</p>
                  <div className="space-y-1 text-xs text-slate-700">
                    <div className="font-bold text-slate-800">Steps:</div>
                    {proj.steps.map((s, idx) => (
                      <div key={idx}>
                        {idx + 1}. {s}
                      </div>
                    ))}
                  </div>
                  <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-3 font-mono text-[11px] text-sky-100">
                    {proj.sourceCode}
                  </pre>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 px-3 py-2 font-mono text-[11px] text-emerald-900">
                    Expected: {proj.expectedResult}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Extensions: {proj.extensions.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Wrong-Answer Review Section */}
        {wrongAnswersForTrack.length > 0 && (
          <section className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
              <RotateCcw className="h-4 w-4 text-amber-700" />
              Review Incorrect Answers ({wrongAnswersForTrack.length})
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {wrongAnswersForTrack.map((item) => (
                <div key={item.questionId} className="rounded-xl border border-amber-200 bg-white p-3.5 text-xs space-y-1.5">
                  <div className="font-bold text-slate-900">{item.question}</div>
                  <div className="text-rose-700">Your answer: {item.selectedOption}</div>
                  <div className="font-semibold text-emerald-700">Correct: {item.correctOption}</div>
                  <div className="text-slate-600">{item.explanation}</div>
                  {onResolveWrongAnswer && (
                    <button
                      type="button"
                      onClick={() => onResolveWrongAnswer(item.questionId)}
                      className="mt-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer"
                    >
                      Mark Reviewed
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </motion.div>
  );
};
