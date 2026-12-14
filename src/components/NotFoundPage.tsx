import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Home, Search, Terminal } from 'lucide-react';
import type { Track } from '../types/curriculum';
import { useDocumentMeta } from '../utils/seo';

interface NotFoundPageProps {
  tracks: Track[];
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ tracks }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useDocumentMeta({
    title: 'Page Not Found (404)',
    description: 'The requested CodePulse page or lesson could not be found.',
    path: '/404',
    noIndex: true
  });

  const quickMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tracks.slice(0, 6);
    return tracks
      .filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortName.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [tracks, query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/tracks?q=${encodeURIComponent(trimmed)}` : '/tracks');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-sm">
        <Terminal className="h-7 w-7" />
      </div>

      <p className="mt-5 text-xs font-extrabold uppercase tracking-widest text-sky-600 dark:text-sky-400">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        We couldn&apos;t find that page on CodePulse
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        The link may have moved or been mistyped. Search our programming tracks below or return to the catalog.
      </p>

      <form onSubmit={handleSearchSubmit} className="mx-auto mt-7 flex max-w-md items-center gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search tracks and topics"
            placeholder="Search Python, DSA, React, SQL..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 cursor-pointer"
        >
          Search
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {quickMatches.length > 0 && (
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {quickMatches.map((t) => (
            <Link
              key={t.id}
              to={`/tracks/${t.id}`}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500"
            >
              {t.shortName}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700"
        >
          <Home className="h-4 w-4" />
          Go Home
        </Link>
        <Link
          to="/tracks"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <BookOpen className="h-4 w-4" />
          Browse All Tracks
        </Link>
      </div>
    </div>
  );
};
