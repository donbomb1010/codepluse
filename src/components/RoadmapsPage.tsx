import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Lock, Play } from 'lucide-react';
import { getAllLessonsInTrack } from '../data/tracks';
import type { Track, UserProgress } from '../types/curriculum';
import { useDocumentMeta } from '../utils/seo';
import { pluralize } from '../utils/trackStats';
import { LanguageLogo } from './LanguageLogo';

interface RoadmapTrackStep {
  trackId: string;
  phaseLabel: string;
  prerequisite?: string;
  estimatedDays: number;
}

interface RoadmapDefinition {
  id: string;
  title: string;
  subtitle: string;
  goal: string;
  steps: RoadmapTrackStep[];
}

const ROADMAPS: RoadmapDefinition[] = [
  {
    id: 'dsa-30-days',
    title: 'DSA in 30 Days',
    subtitle: 'Algorithmic thinking, linear structures, trees, graphs & dynamic programming',
    goal: 'Interview-ready problem solving',
    steps: [
      { trackId: 'python', phaseLabel: 'Days 1–5: Syntax & Complexity Warmup', estimatedDays: 5 },
      {
        trackId: 'dsa',
        phaseLabel: 'Days 6–25: Core Data Structures & Algorithms',
        prerequisite: 'Python or any core language syntax',
        estimatedDays: 20
      },
      {
        trackId: 'problem-solving',
        phaseLabel: 'Days 26–30: Competitive & Timed Pattern Drills',
        prerequisite: 'Arrays, Recursion & Graphs in DSA',
        estimatedDays: 5
      }
    ]
  },
  {
    id: 'python-job-ready',
    title: 'Python Beginner to Job-Ready',
    subtitle: 'Core Python, OOP, Databases, Git & Backend Architecture',
    goal: 'Backend Python & data engineering workflows',
    steps: [
      { trackId: 'python', phaseLabel: 'Stage 1: Python Fundamentals & OOP', estimatedDays: 10 },
      {
        trackId: 'sql',
        phaseLabel: 'Stage 2: Relational Databases & SQL Queries',
        prerequisite: 'Python loops, lists & functions',
        estimatedDays: 7
      },
      {
        trackId: 'git',
        phaseLabel: 'Stage 3: Version Control with Git & GitHub',
        prerequisite: 'Basic terminal usage',
        estimatedDays: 3
      }
    ]
  },
  {
    id: 'fullstack-web-path',
    title: 'Full-Stack Web Path',
    subtitle: 'Semantic HTML, Modern CSS, JavaScript, React & SQL Persistence',
    goal: 'Production frontend & backend web apps',
    steps: [
      { trackId: 'html5', phaseLabel: 'Step 1: Semantic HTML5 & Accessibility', estimatedDays: 4 },
      {
        trackId: 'css3',
        phaseLabel: 'Step 2: CSS Box Model, Flexbox & Grid Layouts',
        prerequisite: 'HTML5 Document Structure',
        estimatedDays: 6
      },
      {
        trackId: 'javascript',
        phaseLabel: 'Step 3: JavaScript ES6+, DOM & Async/Await',
        prerequisite: 'HTML5 & CSS3 basics',
        estimatedDays: 10
      },
      {
        trackId: 'react-web',
        phaseLabel: 'Step 4: React Components, Hooks & State',
        prerequisite: 'JavaScript functions, closures & arrays',
        estimatedDays: 10
      },
      {
        trackId: 'sql',
        phaseLabel: 'Step 5: SQL Schemas, Joins & Data Modeling',
        prerequisite: 'JSON & JavaScript objects',
        estimatedDays: 6
      }
    ]
  }
];

interface RoadmapsPageProps {
  tracks: Track[];
  progress: UserProgress;
}

export const RoadmapsPage: React.FC<RoadmapsPageProps> = ({ tracks, progress }) => {
  useDocumentMeta({
    title: 'Learning Roadmaps — Structured Developer Paths',
    description:
      'Follow ordered learning paths with prerequisites and progress tracking: DSA in 30 Days, Python Beginner to Job-Ready, and Full-Stack Web Path.',
    path: '/roadmaps'
  });

  const trackMap = useMemo(() => new Map(tracks.map((t) => [t.id, t])), [tracks]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <div className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300">
          <Compass className="h-3.5 w-3.5" />
          Curated Learning Paths
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Structured Developer Roadmaps
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Follow ordered tracks with clear prerequisites, or jump straight into any topic whenever you
          already know the fundamentals.
        </p>
      </div>

      <div className="space-y-6">
        {ROADMAPS.map((roadmap) => {
          const resolvedSteps = roadmap.steps
            .map((step) => {
              const track = trackMap.get(step.trackId);
              if (!track) return null;
              const lessons = getAllLessonsInTrack(track);
              const completed = lessons.filter(
                (l) => Boolean(progress.completedLessons[l.id]) || (progress.repsByLesson[l.id] || 0) >= 3
              ).length;
              const nextLesson =
                lessons.find(
                  (l) => !progress.completedLessons[l.id] && (progress.repsByLesson[l.id] || 0) < 3
                ) || lessons[0];
              return { step, track, lessons, completed, nextLesson };
            })
            .filter(Boolean) as Array<{
            step: RoadmapTrackStep;
            track: Track;
            lessons: ReturnType<typeof getAllLessonsInTrack>;
            completed: number;
            nextLesson: ReturnType<typeof getAllLessonsInTrack>[number] | undefined;
          }>;

          const totalTopics = resolvedSteps.reduce((sum, s) => sum + s.lessons.length, 0);
          const totalDone = resolvedSteps.reduce((sum, s) => sum + s.completed, 0);
          const pct = totalTopics ? Math.round((totalDone / totalTopics) * 100) : 0;

          return (
            <section
              key={roadmap.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {roadmap.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{roadmap.subtitle}</p>
                  <div className="mt-2 inline-block rounded-md bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                    Outcome: {roadmap.goal}
                  </div>
                </div>

                <div className="min-w-[200px] rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-600 dark:text-slate-300">Path Progress</span>
                    <span className="text-sky-700 dark:text-sky-400">
                      {totalDone}/{totalTopics} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-full rounded-full bg-sky-600" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                {resolvedSteps.map((entry, idx) => {
                  const prevStepDone =
                    idx === 0 ||
                    (resolvedSteps[idx - 1].lessons.length > 0 &&
                      resolvedSteps[idx - 1].completed >= resolvedSteps[idx - 1].lessons.length);
                  const stepComplete =
                    entry.lessons.length > 0 && entry.completed >= entry.lessons.length;

                  return (
                    <div
                      key={entry.track.id}
                      className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-800/40"
                    >
                      <div className="flex items-start gap-3">
                        <LanguageLogo trackId={entry.track.id} className="h-11 w-11 shrink-0 p-1.5" />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                              {entry.step.phaseLabel}
                            </span>
                            {stepComplete ? (
                              <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                                <CheckCircle2 className="h-3 w-3" /> Completed
                              </span>
                            ) : !prevStepDone && entry.step.prerequisite ? (
                              <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                <Lock className="h-3 w-3" /> Recommended: {entry.step.prerequisite}
                              </span>
                            ) : null}
                          </div>
                          <h3 className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                            {entry.track.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                            {pluralize(entry.lessons.length, 'topic')} &bull; Est. {entry.step.estimatedDays} days &bull;{' '}
                            {entry.completed}/{entry.lessons.length} done
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/tracks/${entry.track.id}`}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                          Syllabus
                        </Link>
                        {entry.nextLesson && (
                          <Link
                            to={`/tracks/${entry.track.id}/${entry.nextLesson.id}`}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
                          >
                            <Play className="h-3 w-3 fill-white" />
                            {entry.completed > 0 ? 'Continue' : 'Start'}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
