import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Route, Routes, useMatch, useNavigate, useParams } from 'react-router-dom';
import { AuthModal } from './components/AuthModal';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from './components/InfoPages';
import { LanguageHub } from './components/LanguageHub';
import { LessonDiscussion } from './components/LessonDiscussion';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { useAuth } from './contexts/AuthContext';
import { ALL_BUILTIN_TRACKS, getLessonInTrack, getTrackById } from './data/tracks';
import { useProgress } from './hooks/useProgress';
import { syncAccountProgress } from './services/cloudSyncService';
import {
  clearAdminState,
  loadAdminState,
  mergeCurriculum,
  saveAdminState,
  type AdminCurriculumState
} from './services/curriculumStore';
import type { ConceptLesson, Track, UserProgress, WrongAnswerEntry } from './types/curriculum';
import { getCatalogTotals } from './utils/trackStats';

const TrackDetailView = lazy(() =>
  import('./components/TrackDetailView').then((m) => ({ default: m.TrackDetailView }))
);

const PracticeWorkspace = lazy(() =>
  import('./components/PracticeWorkspace').then((m) => ({ default: m.PracticeWorkspace }))
);

const AdminGate = lazy(() =>
  import('./components/AdminGate').then((m) => ({ default: m.AdminGate }))
);

const RoadmapsPage = lazy(() =>
  import('./components/RoadmapsPage').then((m) => ({ default: m.RoadmapsPage }))
);

const DashboardPage = lazy(() =>
  import('./components/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);

const LeaderboardPage = lazy(() =>
  import('./components/LeaderboardPage').then((m) => ({ default: m.LeaderboardPage }))
);

const PublicProfilePage = lazy(() =>
  import('./components/PublicProfilePage').then((m) => ({ default: m.PublicProfilePage }))
);

const PracticePage = lazy(() =>
  import('./components/PracticePage').then((m) => ({ default: m.PracticePage }))
);

const ProjectsPage = lazy(() =>
  import('./components/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);

const CommunityPage = lazy(() =>
  import('./components/CommunityPage').then((m) => ({ default: m.CommunityPage }))
);

const VerifyCertificatePage = lazy(() =>
  import('./components/VerifyCertificatePage').then((m) => ({ default: m.VerifyCertificatePage }))
);

const FaqPage = lazy(() =>
  import('./components/SupportPages').then((m) => ({ default: m.FaqPage }))
);

const HelpPage = lazy(() =>
  import('./components/SupportPages').then((m) => ({ default: m.HelpPage }))
);

interface TrackRouteProps {
  tracks: Track[];
  progress: UserProgress;
  onSelectLesson: (trackId: string, lessonId: string) => void;
  onResolveWrongAnswer: (questionId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
}

function TrackRouteView({
  tracks,
  progress,
  onSelectLesson,
  onResolveWrongAnswer,
  onToggleBookmark
}: TrackRouteProps) {
  const { trackId = '' } = useParams();
  const navigate = useNavigate();
  const track = getTrackById(trackId, tracks);

  if (!track) {
    return <NotFoundPage tracks={tracks} />;
  }

  return (
    <TrackDetailView
      track={track}
      allTracks={tracks}
      progress={progress}
      onBack={() => navigate('/tracks')}
      onSelectLesson={(lessonId) => onSelectLesson(track.id, lessonId)}
      onResolveWrongAnswer={onResolveWrongAnswer}
      onToggleBookmark={onToggleBookmark}
    />
  );
}

interface LessonRouteProps {
  tracks: Track[];
  progress: UserProgress;
  onSelectLesson: (trackId: string, lessonId: string) => void;
  onRecordRepetition: (lessonId: string, wpm: number, accuracy: number) => void;
  onToggleCompleted: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onSaveNote: (lessonId: string, note: string) => void;
  onSaveQuizScore: (lessonId: string, score: number, total: number) => void;
  onRecordWrongAnswer: (entry: WrongAnswerEntry) => void;
}

function LessonRouteView({
  tracks,
  progress,
  onSelectLesson,
  onRecordRepetition,
  onToggleCompleted,
  onToggleBookmark,
  onSaveNote,
  onSaveQuizScore,
  onRecordWrongAnswer
}: LessonRouteProps) {
  const { trackId = '', lessonId = '' } = useParams();
  const navigate = useNavigate();
  const track = getTrackById(trackId, tracks);
  const lesson = track ? getLessonInTrack(trackId, lessonId, tracks) : undefined;

  if (!track || !lesson) {
    return <NotFoundPage tracks={tracks} />;
  }

  return (
    <PracticeWorkspace
      key={lesson.id}
      track={track}
      lesson={lesson}
      progress={progress}
      onBackToTrack={() => navigate(`/tracks/${track.id}`)}
      onSelectLesson={(nextId) => onSelectLesson(track.id, nextId)}
      onRecordRepetition={onRecordRepetition}
      onToggleCompleted={onToggleCompleted}
      onToggleBookmark={onToggleBookmark}
      onSaveNote={onSaveNote}
      onSaveQuizScore={onSaveQuizScore}
      onRecordWrongAnswer={onRecordWrongAnswer}
      discussionSlot={<LessonDiscussion lessonId={lesson.id} lessonTitle={lesson.title} />}
    />
  );
}

export function App() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [adminState, setAdminState] = useState<AdminCurriculumState>(() => loadAdminState());
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const {
    progress,
    recordRepetition,
    toggleCompleted,
    toggleBookmark,
    saveNote,
    saveQuizScore,
    issueCertificate,
    recordWrongAnswer,
    resolveWrongAnswer,
    setLastVisited,
    replaceProgress,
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

  const totals = useMemo(() => getCatalogTotals(publishedTracks), [publishedTracks]);

  useEffect(() => {
    if (user) {
      syncAccountProgress(user, progress);
    }
  }, [user, progress]);

  const trackMatch = useMatch('/tracks/:trackId');
  const lessonMatch = useMatch('/tracks/:trackId/:lessonId');
  const activeTrackId = lessonMatch?.params.trackId || trackMatch?.params.trackId;
  const activeLessonId = lessonMatch?.params.lessonId;

  const currentTrack: Track | undefined = activeTrackId
    ? getTrackById(activeTrackId, publishedTracks)
    : undefined;
  const currentLesson: ConceptLesson | undefined =
    activeTrackId && activeLessonId
      ? getLessonInTrack(activeTrackId, activeLessonId, publishedTracks)
      : undefined;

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

  const openTrack = (trackId: string) => {
    navigate(`/tracks/${trackId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (trackId: string, lessonId: string) => {
    setLastVisited(trackId, lessonId);
    navigate(`/tracks/${trackId}/${lessonId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        tracks={publishedTracks}
        currentTrack={currentTrack}
        currentLesson={currentLesson}
        progress={progress}
        onOpenCommandPalette={() => setCmdPaletteOpen(true)}
      />

      <CommandPalette
        open={cmdPaletteOpen}
        onClose={() => setCmdPaletteOpen(false)}
        tracks={publishedTracks}
      />

      <AuthModal guestProgress={progress} onMergedProgress={replaceProgress} />

      <main className="flex-1 min-w-0 w-full">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-12 text-center text-xs font-semibold text-slate-500">
              Loading CodePulse workspace...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage tracks={publishedTracks} progress={progress} />} />
            <Route
              path="/tracks"
              element={
                <LanguageHub
                  tracks={publishedTracks}
                  progress={progress}
                  onSelectTrack={openTrack}
                  onSelectLesson={openLesson}
                  onToggleTrackBookmark={toggleBookmark}
                />
              }
            />
            <Route
              path="/tracks/:trackId"
              element={
                <TrackRouteView
                  tracks={publishedTracks}
                  progress={progress}
                  onSelectLesson={openLesson}
                  onResolveWrongAnswer={resolveWrongAnswer}
                  onToggleBookmark={toggleBookmark}
                />
              }
            />
            <Route
              path="/tracks/:trackId/:lessonId"
              element={
                <LessonRouteView
                  tracks={publishedTracks}
                  progress={progress}
                  onSelectLesson={openLesson}
                  onRecordRepetition={recordRepetition}
                  onToggleCompleted={toggleCompleted}
                  onToggleBookmark={toggleBookmark}
                  onSaveNote={saveNote}
                  onSaveQuizScore={saveQuizScore}
                  onRecordWrongAnswer={recordWrongAnswer}
                />
              }
            />
            <Route
              path="/roadmaps"
              element={<RoadmapsPage tracks={publishedTracks} progress={progress} />}
            />
            <Route
              path="/practice"
              element={<PracticePage tracks={publishedTracks} progress={progress} />}
            />
            <Route
              path="/projects"
              element={<ProjectsPage tracks={publishedTracks} />}
            />
            <Route
              path="/community"
              element={<CommunityPage tracks={publishedTracks} />}
            />
            <Route
              path="/verify"
              element={<VerifyCertificatePage currentProgress={progress} />}
            />
            <Route
              path="/verify/:certId"
              element={<VerifyCertificatePage currentProgress={progress} />}
            />
            <Route
              path="/dashboard"
              element={
                <DashboardPage
                  tracks={publishedTracks}
                  progress={progress}
                  onIssueCertificate={issueCertificate}
                  onResetProgress={resetProgress}
                />
              }
            />
            <Route path="/leaderboard" element={<LeaderboardPage progress={progress} />} />
            <Route
              path="/u/:username"
              element={<PublicProfilePage tracks={publishedTracks} currentProgress={progress} />}
            />
            <Route
              path="/admin"
              element={
                <AdminGate
                  allTracksIncludingDrafts={allTracksIncludingDrafts}
                  onUpdateAdminState={updateAdminState}
                  onResetAdmin={resetAdmin}
                  onBack={() => navigate('/')}
                  onPreviewLesson={openLesson}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage trackCount={totals.totalTracks} topicCount={totals.totalTopics} />}
            />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/404" element={<NotFoundPage tracks={publishedTracks} />} />
            <Route path="*" element={<NotFoundPage tracks={publishedTracks} />} />
          </Routes>
        </Suspense>
      </main>

      <Footer trackCount={publishedTracks.length} />
      <MobileBottomNav />
    </div>
  );
}

export default App;
