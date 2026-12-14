import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  FolderGit2,
  HelpCircle,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal
} from 'lucide-react';
import { buildCanonicalUrl } from '../config/site';
import { CATEGORY_LABELS, getAllLessonsInTrack } from '../data/tracks';
import type { ConceptLesson, DifficultyLevel, Track, TrackCategory, UserProgress } from '../types/curriculum';
import { useDocumentMeta } from '../utils/seo';
import { getCatalogTotals, getTrackMetrics, pluralize } from '../utils/trackStats';
import { LanguageLogo } from './LanguageLogo';

type SortOption = 'popular' | 'az' | 'shortest' | 'difficulty';
type DurationFilter = 'all' | 'short' | 'medium' | 'long';

const DIFFICULTY_RANK: Record<DifficultyLevel, number> = {
  Beginner: 1,
  Elementary: 2,
  Intermediate: 3,
  Advanced: 4,
  Expert: 5
};

interface LanguageHubProps {
  tracks: Track[];
  progress: UserProgress;
  onSelectTrack: (trackId: string) => void;
  onSelectLesson: (trackId: string, lessonId: string) => void;
  onToggleTrackBookmark?: (trackFirstLessonId: string) => void;
}

export const LanguageHub: React.FC<LanguageHubProps> = ({
  tracks,
  progress,
  onSelectTrack,
  onSelectLesson,
  onToggleTrackBookmark
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const initialCat = (searchParams.get('cat') as 'all' | TrackCategory) || 'all';

  const [query, setQuery] = useState(initialQ);
  const [activeCategory, setActiveCategory] = useState<'all' | TrackCategory>(initialCat);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyLevel>('all');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [onlyProjects, setOnlyProjects] = useState(false);
  const [onlyCertificates, setOnlyCertificates] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const totals = useMemo(() => getCatalogTotals(tracks), [tracks]);
  const dsaTrack = useMemo(() => tracks.find((t) => t.id === 'dsa'), [tracks]);
  const dsaTopicCount = dsaTrack ? getTrackMetrics(dsaTrack).topicCount : 0;

  useDocumentMeta({
    title: `All ${totals.totalTracks} Programming Tracks & CS Courses`,
    description: `Browse ${totals.totalTracks} structured tracks and ${totals.totalTopics} interactive programming topics across DSA, Python, Java, JavaScript, C++, SQL, React, and Flutter.`,
    path: '/tracks',
    keywords: 'programming courses catalog, DSA course, Python track, Java track, JavaScript track, SQL interactive, Flutter tutorial, Docker Linux Git',
    jsonLd: [
      {
        '@type': 'CollectionPage',
        name: `CodePulse ${totals.totalTracks} Programming Tracks`,
        url: buildCanonicalUrl('/tracks'),
        description: `${totals.totalTracks} complete programming courses covering ${totals.totalTopics} topics and ${totals.totalMcqs} quizzes.`
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: buildCanonicalUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'All Tracks', item: buildCanonicalUrl('/tracks') }
        ]
      }
    ]
  });

  const handleQueryChange = (value: string) => {
    setQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const trackEntries = useMemo(
    () =>
      tracks.map((track, index) => ({
        track,
        index,
        metrics: getTrackMetrics(track)
      })),
    [tracks]
  );

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = trackEntries.filter(({ track, metrics }) => {
      if (activeCategory !== 'all' && track.category !== activeCategory) return false;
      if (difficultyFilter !== 'all' && metrics.primaryDifficulty !== difficultyFilter) return false;
      if (durationFilter === 'short' && metrics.totalMinutes >= 60) return false;
      if (
        durationFilter === 'medium' &&
        (metrics.totalMinutes < 60 || metrics.totalMinutes > 180)
      ) {
        return false;
      }
      if (durationFilter === 'long' && metrics.totalMinutes <= 180) return false;
      if (onlyProjects && metrics.projectCount === 0) return false;
      if (onlyCertificates && metrics.topicCount === 0) return false;

      if (!q) return true;
      const lessons = getAllLessonsInTrack(track);
      return (
        track.name.toLowerCase().includes(q) ||
        track.shortName.toLowerCase().includes(q) ||
        track.tagline.toLowerCase().includes(q) ||
        track.description.toLowerCase().includes(q) ||
        lessons.some(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.shortSummary.toLowerCase().includes(q) ||
            (l.subtopics || []).some((s) => s.toLowerCase().includes(q))
        )
      );
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'az') return a.track.name.localeCompare(b.track.name);
      if (sortBy === 'shortest') return a.metrics.totalMinutes - b.metrics.totalMinutes;
      if (sortBy === 'difficulty') {
        return (
          DIFFICULTY_RANK[a.metrics.primaryDifficulty] -
          DIFFICULTY_RANK[b.metrics.primaryDifficulty]
        );
      }
      if (b.metrics.topicCount !== a.metrics.topicCount) {
        return b.metrics.topicCount - a.metrics.topicCount;
      }
      return a.index - b.index;
    });

    return sorted;
  }, [
    trackEntries,
    activeCategory,
    difficultyFilter,
    durationFilter,
    onlyProjects,
    onlyCertificates,
    query,
    sortBy
  ]);

  const matchingLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results: { track: Track; lesson: ConceptLesson }[] = [];
    for (const track of tracks) {
      for (const lesson of getAllLessonsInTrack(track)) {
        if (
          lesson.title.toLowerCase().includes(q) ||
          lesson.shortSummary.toLowerCase().includes(q) ||
          (lesson.subtopics || []).some((s) => s.toLowerCase().includes(q))
        ) {
          results.push({ track, lesson });
        }
      }
    }
    return results.slice(0, 9);
  }, [tracks, query]);

  const activeCategoryLabel =
    CATEGORY_LABELS.find((c) => c.id === activeCategory)?.label || 'All Tracks';

  const resetAllFilters = () => {
    handleQueryChange('');
    setActiveCategory('all');
    setDifficultyFilter('all');
    setDurationFilter('all');
    setOnlyProjects(false);
    setOnlyCertificates(false);
    setSortBy('popular');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto w-full min-w-0 max-w-7xl px-4 pb-16 pt-7 sm:px-6"
    >
      {/* Header Banner */}
      <section className="rounded-2xl border border-sky-100 bg-gradient-to-r from-white via-sky-50/60 to-white p-6 shadow-2xs sm:p-8 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300">
              {pluralize(totals.totalTracks, 'Track')} &bull; {pluralize(totals.totalTopics, 'Topic')} &bull;{' '}
              {pluralize(totals.totalMcqs, 'MCQ')}
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Curriculum Catalog &amp; Practice Tracks
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every single track includes complete foundations, interactive Ghost-Code practice, topic
              quizzes, and real-world projects with verified metrics.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {dsaTrack && (
              <button
                type="button"
                onClick={() => onSelectTrack('dsa')}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-sky-700 cursor-pointer"
              >
                DSA ({pluralize(dsaTopicCount, 'Topic')})
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelectLesson('flutter', 'fl-stateful-counter')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Flutter Live UI
            </button>
            <button
              type="button"
              onClick={() => onSelectLesson('sql', 'sql-create-table')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Live SQL Tables
            </button>
          </div>
        </div>
      </section>

      {/* Search, Filters & View Mode Bar */}
      <section className="mt-6 space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:w-96 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              aria-label="Search tracks and topics"
              placeholder="Search Python, DSA, React, SQL, Pointers..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <SlidersHorizontal className="h-3.5 w-3.5 text-sky-600" />
            </div>

            <select
              aria-label="Filter by difficulty"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as 'all' | DifficultyLevel)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="all">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Elementary">Elementary</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>

            <select
              aria-label="Filter by duration"
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value as DurationFilter)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="all">Any Duration</option>
              <option value="short">Quick (&lt; 1 hr)</option>
              <option value="medium">Standard (1–3 hrs)</option>
              <option value="long">Deep Dive (3+ hrs)</option>
            </select>

            <button
              type="button"
              onClick={() => setOnlyProjects((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                onlyProjects
                  ? 'border-sky-500 bg-sky-50 text-sky-700 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              Has Projects
            </button>

            <button
              type="button"
              onClick={() => setOnlyCertificates((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                onlyCertificates
                  ? 'border-sky-500 bg-sky-50 text-sky-700 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              Certificate
            </button>

            <select
              aria-label="Sort tracks"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="popular">Sort: Recommended</option>
              <option value="az">Sort: A–Z</option>
              <option value="shortest">Sort: Shortest</option>
              <option value="difficulty">Sort: Difficulty</option>
            </select>

            <div className="flex items-center rounded-xl border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`rounded-lg p-1.5 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`rounded-lg p-1.5 cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_LABELS.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Topic Direct Matches */}
      {matchingLessons.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <Code2 className="h-3.5 w-3.5 text-sky-600" />
            Matching Topics &amp; Programs ({matchingLessons.length})
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matchingLessons.map(({ track, lesson }) => {
              const reps = progress.repsByLesson[lesson.id] || 0;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onSelectLesson(track.id, lesson.id)}
                  className="flex items-start gap-3 rounded-xl border border-sky-200 bg-white p-3.5 text-left transition hover:border-sky-400 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 cursor-pointer"
                >
                  <LanguageLogo trackId={track.id} className="h-9 w-9 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                        {track.shortName} &bull; Topic {lesson.stepNumber}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        {Math.min(reps, 3)}/3 reps
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-bold text-slate-900 dark:text-white">
                      {lesson.title}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-xs text-slate-600 dark:text-slate-300">
                      {lesson.shortSummary}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Results Header & Grid / List */}
      <section className="mt-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {activeCategoryLabel}
            {difficultyFilter !== 'all' ? ` • ${difficultyFilter}` : ''}
          </h2>
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Showing {filteredEntries.length} of {pluralize(tracks.length, 'track')}
          </span>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              No tracks matched your current search or filter settings.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-3 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
                : 'space-y-3'
            }
          >
            {filteredEntries.map(({ track, metrics }) => {
              const lessons = getAllLessonsInTrack(track);
              const firstLessonId = lessons[0]?.id;
              const isTrackSaved = Boolean(firstLessonId && progress.bookmarks[firstLessonId]);
              const completed = lessons.filter(
                (l) => Boolean(progress.completedLessons[l.id]) || (progress.repsByLesson[l.id] || 0) >= 3
              ).length;
              const pct = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;
              const hoursLabel =
                metrics.totalMinutes >= 60
                  ? `${(metrics.totalMinutes / 60).toFixed(1)}h`
                  : `${metrics.totalMinutes}m`;

              return (
                <motion.div
                  key={track.id}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.14 }}
                  onClick={() => onSelectTrack(track.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectTrack(track.id);
                    }
                  }}
                  className={`group flex min-w-0 w-full max-w-full ${
                    viewMode === 'list'
                      ? 'flex-col sm:flex-row sm:items-center justify-between gap-4'
                      : 'flex-col justify-between h-full'
                  } rounded-2xl border p-5 transition cursor-pointer ${
                    track.id === 'dsa'
                      ? 'border-sky-300 bg-sky-50/30 hover:border-sky-400 hover:shadow-md dark:border-sky-700 dark:bg-sky-950/20'
                      : 'border-slate-200 bg-white hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <LanguageLogo trackId={track.id} className="h-12 w-12 shrink-0 p-2" />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                                metrics.honestStatus === 'Complete'
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : metrics.honestStatus === 'In Progress'
                                  ? 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              }`}
                            >
                              {metrics.honestBadge}
                            </span>
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {metrics.primaryDifficulty}
                            </span>
                          </div>
                          <h3 className="mt-1.5 truncate text-base font-bold text-slate-900 transition-colors group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
                            {track.name}
                          </h3>
                        </div>
                      </div>

                      {firstLessonId && onToggleTrackBookmark && (
                        <button
                          type="button"
                          aria-label={isTrackSaved ? `Remove bookmark for ${track.name}` : `Bookmark ${track.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleTrackBookmark(firstLessonId);
                          }}
                          className="shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-amber-50 hover:text-amber-500 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <Bookmark
                            className={`h-4 w-4 ${isTrackSaved ? 'fill-amber-400 text-amber-500' : ''}`}
                          />
                        </button>
                      )}
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 line-clamp-2 dark:text-slate-300">
                      {track.tagline}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 dark:bg-slate-800">
                        <HelpCircle className="h-3 w-3 text-sky-600" />
                        {pluralize(metrics.mcqCount, 'MCQ')}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 dark:bg-slate-800">
                        <Clock className="h-3 w-3 text-sky-600" />
                        {hoursLabel}
                      </span>
                      {metrics.projectCount > 0 && (
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 dark:bg-slate-800">
                          {pluralize(metrics.projectCount, 'Project')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className={
                      viewMode === 'list'
                        ? 'sm:w-56 shrink-0 flex flex-col justify-center gap-2'
                        : 'mt-5 border-t border-slate-100 pt-3.5 dark:border-slate-800'
                    }
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
                        <BookOpen className="h-3.5 w-3.5 text-sky-600" />
                        {pluralize(metrics.moduleCount, 'mod')} &bull;{' '}
                        {pluralize(metrics.topicCount, 'topic')}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-sky-700 dark:text-sky-400">
                        {completed === lessons.length && lessons.length > 0 ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="text-emerald-700 dark:text-emerald-400">100%</span>
                          </>
                        ) : completed > 0 ? (
                          `Continue (${pct}%)`
                        ) : (
                          'Start →'
                        )}
                      </span>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-sky-600 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </motion.div>
  );
};
