import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, FolderGit2, Layers, Search } from 'lucide-react';
import type { ProjectItem, Track } from '../types/curriculum';
import { useDocumentMeta } from '../utils/seo';
import { CP_BADGE, CP_BTN, CP_CARD, CP_INPUT } from '../styles/designSystem';
import { LanguageLogo } from './LanguageLogo';

interface ProjectsPageProps {
  tracks: Track[];
}

type ProjectDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

interface ProjectEntry {
  track: Track;
  project: ProjectItem;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ tracks }) => {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState<'all' | ProjectDifficulty>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useDocumentMeta({
    title: 'Real-World Coding Projects — CodePulse',
    description:
      'Build real-world capstone projects across all 68 languages and frameworks with guided implementation steps and starter code.',
    path: '/projects'
  });

  const allProjects = useMemo<ProjectEntry[]>(() => {
    const list: ProjectEntry[] = [];
    for (const track of tracks) {
      for (const project of track.projects || []) {
        list.push({ track, project });
      }
    }
    return list;
  }, [tracks]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProjects.filter(({ track, project }) => {
      if (difficulty !== 'all' && project.difficulty !== difficulty) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.overview.toLowerCase().includes(q) ||
        track.name.toLowerCase().includes(q) ||
        project.requiredConcepts.some((c: string) => c.toLowerCase().includes(q))
      );
    });
  }, [allProjects, search, difficulty]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <section className={`${CP_CARD} p-6 sm:p-7`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className={CP_BADGE.brand}>
              <FolderGit2 className="h-3.5 w-3.5" />
              Capstone Project Library
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Build Portfolio-Grade Projects
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {allProjects.length} complete capstone projects across all 68 tracks, each paired with
              step-by-step instructions and production code.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <Layers className="h-4 w-4 text-sky-600" />
            Showing {filtered.length} of {allProjects.length} projects
          </div>
        </div>

        <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3 dark:border-slate-800">
          <div className="relative sm:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects by technology, concept, or title..."
              aria-label="Search capstone projects"
              className={`${CP_INPUT} pl-9`}
            />
          </div>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as 'all' | ProjectDifficulty)}
            aria-label="Filter projects by difficulty"
            className={CP_INPUT}
          >
            <option value="all">All Difficulty Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className={`${CP_CARD} p-10 text-center`}>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            No projects matched your search filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setDifficulty('all');
            }}
            className={`mt-4 ${CP_BTN.primary} py-2 text-xs`}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map(({ track, project }) => {
            const key = `${track.id}:${project.id}`;
            const isOpen = expandedId === key;

            return (
              <article key={key} className={`${CP_CARD} flex flex-col justify-between p-5`}>
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <LanguageLogo trackId={track.id} className="h-10 w-10 shrink-0 p-1.5" />
                      <div>
                        <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                          {track.name}
                        </span>
                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {project.title}
                        </h2>
                      </div>
                    </div>
                    <span
                      className={
                        project.difficulty === 'Beginner'
                          ? CP_BADGE.success
                          : project.difficulty === 'Intermediate'
                          ? CP_BADGE.warning
                          : CP_BADGE.neutral
                      }
                    >
                      {project.difficulty}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.overview}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.requiredConcepts.slice(0, 5).map((concept: string) => (
                      <span key={concept} className={CP_BADGE.neutral}>
                        {concept}
                      </span>
                    ))}
                  </div>

                  {isOpen && (
                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Implementation Steps
                        </div>
                        <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300">
                          {project.steps.map((step: string, i: number) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </div>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Reference Implementation
                        </div>
                        <pre className="mt-1.5 max-h-56 max-w-full overflow-auto rounded-xl bg-slate-950 p-3 font-mono text-[11px] text-slate-100">
                          {project.sourceCode}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : key)}
                    className={CP_BTN.ghost}
                  >
                    {isOpen ? (
                      <>
                        <ChevronUp className="h-3.5 w-3.5" />
                        Hide Build Guide
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" />
                        View Build Guide
                      </>
                    )}
                  </button>

                  <Link to={`/tracks/${track.id}`} className={`${CP_BTN.primary} py-2 text-xs`}>
                    Open {track.shortName} Track &rarr;
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
