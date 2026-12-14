import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Code2, FolderGit2, Search, X } from 'lucide-react';
import { getAllLessonsInTrack } from '../data/tracks';
import type { Track } from '../types/curriculum';
import { LanguageLogo } from './LanguageLogo';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  tracks: Track[];
}

interface SearchHit {
  kind: 'track' | 'lesson' | 'project';
  id: string;
  title: string;
  subtitle: string;
  trackId: string;
  to: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, tracks }) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    const hits: SearchHit[] = [];

    for (const t of tracks) {
      if (
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortName.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q)
      ) {
        hits.push({
          kind: 'track',
          id: `t-${t.id}`,
          title: t.name,
          subtitle: `Track • ${t.tagline}`,
          trackId: t.id,
          to: `/tracks/${t.id}`
        });
      }
    }

    if (q) {
      for (const t of tracks) {
        for (const l of getAllLessonsInTrack(t)) {
          if (
            l.title.toLowerCase().includes(q) ||
            l.shortSummary.toLowerCase().includes(q) ||
            (l.subtopics || []).some((s) => s.toLowerCase().includes(q))
          ) {
            hits.push({
              kind: 'lesson',
              id: `l-${t.id}-${l.id}`,
              title: l.title,
              subtitle: `${t.shortName} • Topic ${l.stepNumber} • ${l.shortSummary}`,
              trackId: t.id,
              to: `/tracks/${t.id}/${l.id}`
            });
          }
        }
        for (const p of t.projects || []) {
          if (
            p.title.toLowerCase().includes(q) ||
            p.overview.toLowerCase().includes(q)
          ) {
            hits.push({
              kind: 'project',
              id: `p-${t.id}-${p.id}`,
              title: p.title,
              subtitle: `${t.shortName} Project • ${p.difficulty}`,
              trackId: t.id,
              to: `/tracks/${t.id}`
            });
          }
        }
      }
    }

    return hits.slice(0, 12);
  }, [tracks, query]);

  const safeIdx = Math.min(activeIdx, Math.max(0, results.length - 1));

  if (!open) return null;

  const go = (hit: SearchHit) => {
    setQuery('');
    setActiveIdx(0);
    onClose();
    navigate(hit.to);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[safeIdx]) {
      e.preventDefault();
      go(results[safeIdx]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 px-4 pt-16 sm:pt-24 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Global search palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 shrink-0 text-sky-600" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search any of 68 tracks, 439 topics, or 71 projects..."
            aria-label="Global curriculum search"
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500 dark:text-slate-100"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search palette"
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              No tracks, topics, or projects matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((hit, idx) => (
                <li key={hit.id}>
                  <button
                    type="button"
                    onClick={() => go(hit)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                      idx === safeIdx
                        ? 'bg-sky-50 text-sky-900 dark:bg-sky-950/70 dark:text-sky-100'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <LanguageLogo trackId={hit.trackId} className="h-8 w-8 shrink-0 p-1" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          {hit.kind === 'track' ? (
                            <BookOpen className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                          ) : hit.kind === 'project' ? (
                            <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                          ) : (
                            <Code2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          )}
                          <span className="truncate text-xs font-bold">{hit.title}</span>
                        </div>
                        <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {hit.subtitle}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
          <span>Arrows to navigate &bull; Enter to open &bull; Esc to close</span>
          <span className="hidden sm:inline font-mono">Ctrl / Cmd + K</span>
        </div>
      </div>
    </div>
  );
};
