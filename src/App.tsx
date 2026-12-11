import { Suspense, lazy, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LanguageHub } from './components/LanguageHub';
import { Navbar } from './components/Navbar';
import { SplashScreen } from './components/SplashScreen';
import { ALL_BUILTIN_TRACKS, getLessonInTrack, getTrackById } from './data/tracks';
import { useProgress } from './hooks/useProgress';
import {
  clearAdminState,
  loadAdminState,
  mergeCurriculum,
  saveAdminState,
  type AdminCurriculumState
} from './services/curriculumStore';

const TrackDetailView = lazy(() =>
  import('./components/TrackDetailView').then((m) => ({ default: m.TrackDetailView }))
);

const PracticeWorkspace = lazy(() =>
  import('./components/PracticeWorkspace').then((m) => ({ default: m.PracticeWorkspace }))
);

const AdminPanel = lazy(() =>
  import('./components/AdminPanel').then((m) => ({ default: m.AdminPanel }))
);

type AppView =
  | { kind: 'hub' }
  | { kind: 'admin' }
  | { kind: 'track'; trackId: string }
  | { kind: 'workspace'; trackId: string; lessonId: string };

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [view, setView] = useState<AppView>({ kind: 'hub' });
  const [adminState, setAdminState] = useState<AdminCurriculumState>(() => loadAdminState());

  const {
    progress,
    recordRepetition,
    toggleCompleted,
    toggleBookmark,
    saveNote,
    saveQuizScore,
    recordWrongAnswer,
    resolveWrongAnswer,
    setLastVisited,
    resetProgress
  } = useProgress();

  const publishedTracks = useMemo(
    () => mergeCurriculum(ALL_BUILTIN_TRACKS, adminState, false),
    [adminState]
  );

  const allTracksIncludingDrafts = useMemo(
    () => mergeCurriculum(ALL_BUILTIN_TRACKS, adminState, true),
    [adminState]
  );

  const updateAdminState = (updater: (prev: AdminCurriculumState) => AdminCurriculumState) => {
    setAdminState((prev) => {
      const next = updater(prev);
      saveAdminState(next);
      return next;
    });
  };

  const resetAdmin = () => {
    clearAdminState();
    setAdminState(loadAdminState());
  };

  const activeTracks = view.kind === 'admin' ? allTracksIncludingDrafts : publishedTracks;
  const currentTrack =
    view.kind === 'track' || view.kind === 'workspace'
      ? getTrackById(view.trackId, allTracksIncludingDrafts)
      : undefined;
  const currentLesson =
    view.kind === 'workspace'
      ? getLessonInTrack(view.trackId, view.lessonId, allTracksIncludingDrafts)
      : undefined;

  const openTrack = (trackId: string) => {
    setView({ kind: 'track', trackId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (trackId: string, lessonId: string) => {
    setLastVisited(trackId, lessonId);
    setView({ kind: 'workspace', trackId, lessonId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resumeLast = () => {
    if (progress.lastVisited) {
      openLesson(progress.lastVisited.trackId, progress.lastVisited.lessonId);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <AnimatePresence>
        {showSplash && (
          <SplashScreen
            key="splash"
            trackCount={publishedTracks.length}
            onComplete={() => setShowSplash(false)}
          />
        )}
      </AnimatePresence>

      <Navbar
        currentTrack={currentTrack}
        currentLesson={currentLesson}
        isAdminOpen={view.kind === 'admin'}
        progress={progress}
        onGoHome={() => setView({ kind: 'hub' })}
        onGoTrack={openTrack}
        onOpenAdmin={() => setView({ kind: 'admin' })}
        onReplaySplash={() => setShowSplash(true)}
        onResumeLast={resumeLast}
      />

      <main className="flex-1">
        {view.kind === 'hub' && (
          <LanguageHub
            tracks={activeTracks}
            progress={progress}
            onSelectTrack={openTrack}
            onSelectLesson={openLesson}
          />
        )}

        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-12 text-center text-xs font-semibold text-slate-500">
              Loading workspace...
            </div>
          }
        >
          {view.kind === 'admin' && (
            <AdminPanel
              allTracksIncludingDrafts={allTracksIncludingDrafts}
              onUpdateAdminState={updateAdminState}
              onResetAdmin={resetAdmin}
              onBack={() => setView({ kind: 'hub' })}
              onPreviewLesson={openLesson}
            />
          )}

          {view.kind === 'track' && currentTrack && (
            <TrackDetailView
              track={currentTrack}
              progress={progress}
              onBack={() => setView({ kind: 'hub' })}
              onSelectLesson={(lessonId) => openLesson(currentTrack.id, lessonId)}
              onResolveWrongAnswer={resolveWrongAnswer}
            />
          )}

          {view.kind === 'workspace' && currentTrack && currentLesson && (
            <PracticeWorkspace
              key={currentLesson.id}
              track={currentTrack}
              lesson={currentLesson}
              progress={progress}
              onBackToTrack={() => openTrack(currentTrack.id)}
              onSelectLesson={(lessonId) => openLesson(currentTrack.id, lessonId)}
              onRecordRepetition={recordRepetition}
              onToggleCompleted={toggleCompleted}
              onToggleBookmark={toggleBookmark}
              onSaveNote={saveNote}
              onSaveQuizScore={saveQuizScore}
              onRecordWrongAnswer={recordWrongAnswer}
            />
          )}
        </Suspense>
      </main>

      <footer className="border-t border-slate-200/80 bg-white/80 py-5 text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <div>
            <span className="font-bold text-slate-700">CodePulse</span> &mdash; Developer
            Education &amp; Practice Platform ({publishedTracks.length} Tracks)
          </div>
          {progress.totalReps > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              className="text-xs font-medium text-slate-400 underline-offset-2 hover:text-rose-500 hover:underline cursor-pointer"
            >
              Reset Local Progress
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}

export default App;
