import React from 'react';
import { CheckCircle2, ChevronRight, Play, RotateCcw, Settings2, Terminal } from 'lucide-react';
import type { ConceptLesson, Track, UserProgress } from '../types/curriculum';

interface NavbarProps {
  currentTrack?: Track;
  currentLesson?: ConceptLesson;
  isAdminOpen?: boolean;
  progress: UserProgress;
  onGoHome: () => void;
  onGoTrack: (trackId: string) => void;
  onOpenAdmin: () => void;
  onReplaySplash: () => void;
  onResumeLast: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTrack,
  currentLesson,
  isAdminOpen = false,
  progress,
  onGoHome,
  onGoTrack,
  onOpenAdmin,
  onReplaySplash,
  onResumeLast
}) => {
  const completedCount = new Set([
    ...Object.entries(progress.completedLessons)
      .filter(([, done]) => done)
      .map(([id]) => id),
    ...Object.entries(progress.repsByLesson)
      .filter(([, reps]) => reps >= 3)
      .map(([id]) => id)
  ]).size;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="flex shrink-0 items-center gap-2.5 rounded-lg pr-2 text-left transition hover:opacity-90 cursor-pointer"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white">
              <Terminal className="h-4 w-4" />
            </div>
            <div className="hidden sm:block whitespace-nowrap">
              <div className="text-sm font-bold tracking-tight text-slate-900 leading-none">
                Code<span className="text-sky-600">Pulse</span>
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                Developer Practice Platform
              </div>
            </div>
          </button>

          {isAdminOpen ? (
            <div className="flex shrink-0 items-center gap-1.5 text-sm text-slate-400">
              <ChevronRight className="h-4 w-4 shrink-0" />
              <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">
                Admin Studio
              </span>
            </div>
          ) : (
            <>
              {currentTrack && (
                <div className="flex shrink-0 items-center gap-1.5 text-sm text-slate-400">
                  <ChevronRight className="h-4 w-4 shrink-0" />
                  <button
                    type="button"
                    onClick={() => onGoTrack(currentTrack.id)}
                    className={`whitespace-nowrap rounded-lg px-2 py-1 text-xs font-semibold transition cursor-pointer ${
                      currentLesson
                        ? 'text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                        : 'bg-sky-50 text-sky-700'
                    }`}
                  >
                    {currentTrack.shortName}
                  </button>
                </div>
              )}

              {currentLesson && (
                <div className="hidden md:flex min-w-0 items-center gap-1.5 text-sm text-slate-400">
                  <ChevronRight className="h-4 w-4 shrink-0" />
                  <span className="max-w-[260px] truncate rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">
                    {currentLesson.stepNumber}. {currentLesson.title}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {!currentLesson && !isAdminOpen && progress.lastVisited && (
            <button
              type="button"
              onClick={onResumeLast}
              className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-100 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-sky-600 text-sky-600" />
              Resume Last Topic
            </button>
          )}

          <div className="flex items-center gap-2.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
            <span>{progress.totalReps} reps</span>
            <span className="h-3.5 w-px bg-slate-200" />
            <span className="flex items-center gap-1 text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              {completedCount} completed
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              isAdminOpen
                ? 'border-sky-600 bg-sky-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700'
            }`}
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Admin Studio</span>
          </button>

          <button
            type="button"
            onClick={onReplaySplash}
            title="Show Welcome Screen"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-600 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
