import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bookmark, BookOpen, CheckCircle2, Code2, Search } from 'lucide-react';
import { CATEGORY_LABELS, getAllLessonsInTrack } from '../data/tracks';
import type { ConceptLesson, Track, TrackCategory, UserProgress } from '../types/curriculum';
import { LanguageLogo } from './LanguageLogo';

interface LanguageHubProps {
  tracks: Track[];
  progress: UserProgress;
  onSelectTrack: (trackId: string) => void;
  onSelectLesson: (trackId: string, lessonId: string) => void;
}

export const LanguageHub: React.FC<LanguageHubProps> = ({
  tracks,
  progress,
  onSelectTrack,
  onSelectLesson
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | TrackCategory>('all');

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tracks.filter((track) => {
      const catMatch = activeCategory === 'all' || track.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const lessons = getAllLessonsInTrack(track);
      return (
        track.name.toLowerCase().includes(q) ||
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
  }, [tracks, query, activeCategory]);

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

  const bookmarkedItems = useMemo(() => {
    const list: { track: Track; lesson: ConceptLesson }[] = [];
    for (const track of tracks) {
      for (const lesson of getAllLessonsInTrack(track)) {
        if (progress.bookmarks[lesson.id]) {
          list.push({ track, lesson });
        }
      }
    }
    return list;
  }, [tracks, progress.bookmarks]);

  const totalConcepts = useMemo(
    () => tracks.reduce((sum, t) => sum + getAllLessonsInTrack(t).length, 0),
    [tracks]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-7xl px-4 pb-16 pt-7 sm:px-6"
    >
      {/* Engineering Banner */}
      <section className="rounded-2xl border border-sky-100 bg-gradient-to-r from-white via-sky-50/60 to-white p-6 shadow-2xs sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">
              {tracks.length} Languages, Frameworks &amp; CS Subjects &bull; {totalConcepts} Topics
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Learn Every Language, Framework &amp; CS Subject in Depth
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Select any language, web/mobile framework, database, or core CS track. Study
              detailed concepts, multiple examples, coding exercises, MCQs, interview prep, and
              practice live in the code workspace or interactive mobile screen.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectTrack('dsa')}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-sky-700 cursor-pointer"
            >
              DSA (20 Topics)
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectLesson('flutter', 'fl-stateful-counter')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
            >
              Flutter Live UI
            </button>
            <button
              type="button"
              onClick={() => onSelectLesson('react-native', 'rn-usestate')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
            >
              React Native UI
            </button>
            <button
              type="button"
              onClick={() => onSelectLesson('sql', 'sql-create-table')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
            >
              Live SQL Tables
            </button>
          </div>
        </div>
      </section>

      {/* Bookmarked Quick Strip */}
      {bookmarkedItems.length > 0 && (
        <section className="mt-5 rounded-xl border border-amber-200/80 bg-amber-50/40 p-3.5">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-800">
            <Bookmark className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            Bookmarked Topics ({bookmarkedItems.length})
          </div>
          <div className="flex flex-wrap gap-2">
            {bookmarkedItems.slice(0, 8).map(({ track, lesson }) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectLesson(track.id, lesson.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-amber-300 cursor-pointer"
              >
                <span className="text-sky-700">{track.shortName}:</span>
                {lesson.title}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Search & Category Tabs */}
      <section className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:w-80 xl:w-96 shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any language, topic, or subtopic (Pointers, BLoC, ACID, Trie...)"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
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
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Direct Topic Search Matches */}
      {matchingLessons.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Code2 className="h-3.5 w-3.5 text-sky-600" />
            Matching Topics &amp; Programs
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matchingLessons.map(({ track, lesson }) => {
              const reps = progress.repsByLesson[lesson.id] || 0;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onSelectLesson(track.id, lesson.id)}
                  className="flex items-start gap-3 rounded-xl border border-sky-200 bg-white p-3.5 text-left transition hover:border-sky-400 hover:shadow-sm cursor-pointer"
                >
                  <LanguageLogo trackId={track.id} className="h-9 w-9 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-sky-700">
                        {track.shortName} &bull; Topic {lesson.stepNumber}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {Math.min(reps, 3)}/3 reps
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-bold text-slate-900">
                      {lesson.title}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                      {lesson.shortSummary}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Language & Domain Grid */}
      <section className="mt-7">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            All Languages, Frameworks &amp; CS Courses
          </h2>
          <span className="text-xs font-medium text-slate-500">
            {filteredTracks.length} of {tracks.length} tracks
          </span>
        </div>

        {filteredTracks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No tracks matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 rounded-lg bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-100 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTracks.map((track) => {
              const lessons = getAllLessonsInTrack(track);
              const completed = lessons.filter(
                (l) => Boolean(progress.completedLessons[l.id]) || (progress.repsByLesson[l.id] || 0) >= 3
              ).length;
              const pct = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;

              return (
                <motion.div
                  key={track.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.16 }}
                  onClick={() => onSelectTrack(track.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectTrack(track.id);
                    }
                  }}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 transition cursor-pointer ${
                    track.id === 'dsa'
                      ? 'border-sky-300 bg-sky-50/30 hover:border-sky-400 hover:shadow-md'
                      : 'border-slate-200 bg-white hover:border-sky-300 hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <LanguageLogo trackId={track.id} className="h-12 w-12 shrink-0 p-2" />
                        <div>
                          <span className="inline-block rounded-md border border-sky-100 bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700">
                            {track.badge}
                          </span>
                          <h3 className="mt-1 text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                            {track.name}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-2">
                      {track.tagline}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {track.highlights.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 font-medium text-slate-500">
                        <BookOpen className="h-3.5 w-3.5 text-sky-600" />
                        {track.modules.length} module{track.modules.length > 1 ? 's' : ''} &bull;{' '}
                        {lessons.length} topic{lessons.length > 1 ? 's' : ''}
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-sky-700">
                        {completed === lessons.length && lessons.length > 0 ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Completed</span>
                          </>
                        ) : (
                          `${completed}/${lessons.length} done`
                        )}
                      </span>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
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
