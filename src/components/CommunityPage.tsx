import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MessageSquare, Search, Trophy, Users } from 'lucide-react';
import { getAllLessonsInTrack } from '../data/tracks';
import { getAllLocalLeaderboardProfiles } from '../services/cloudSyncService';
import type { ConceptLesson, Track } from '../types/curriculum';
import { useDocumentMeta } from '../utils/seo';
import { CP_BADGE, CP_BTN, CP_CARD, CP_INPUT } from '../styles/designSystem';

interface StoredDiscussionPost {
  id: string;
  lessonId: string;
  authorName: string;
  body: string;
  createdAt: string;
  replies: Array<{
    id: string;
    authorName: string;
    body: string;
    createdAt: string;
  }>;
}

const DISCUSSION_KEY = 'codepulse_discussions_v1';

function readAllDiscussions(): StoredDiscussionPost[] {
  try {
    const raw = localStorage.getItem(DISCUSSION_KEY);
    if (!raw) return [];
    const map = JSON.parse(raw) as Record<string, StoredDiscussionPost[]>;
    return Object.values(map)
      .flat()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export const CommunityPage: React.FC<{ tracks: Track[] }> = ({ tracks }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedTrackId, setSelectedTrackId] = useState(tracks[0]?.id || 'dsa');

  useDocumentMeta({
    title: 'Community Discussions & Learner Hub — CodePulse',
    description:
      'Browse topic-linked programming questions, discussions, and learner standings across CodePulse.',
    path: '/community'
  });

  const lessonLookup = useMemo(() => {
    const map = new Map<string, { track: Track; lesson: ConceptLesson }>();
    for (const track of tracks) {
      for (const lesson of getAllLessonsInTrack(track)) {
        map.set(lesson.id, { track, lesson });
      }
    }
    return map;
  }, [tracks]);

  const posts = useMemo(() => {
    const all = readAllDiscussions();
    const q = search.trim().toLowerCase();
    if (!q) return all;
    return all.filter((p) => {
      const ctx = lessonLookup.get(p.lessonId);
      return (
        p.body.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        (ctx &&
          (ctx.lesson.title.toLowerCase().includes(q) ||
            ctx.track.name.toLowerCase().includes(q)))
      );
    });
  }, [search, lessonLookup]);

  const topLearners = useMemo(() => getAllLocalLeaderboardProfiles().slice(0, 5), []);

  const selectedTrack = tracks.find((t) => t.id === selectedTrackId) || tracks[0];
  const firstLesson = selectedTrack ? getAllLessonsInTrack(selectedTrack)[0] : undefined;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <section className={`${CP_CARD} p-6 sm:p-7`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className={CP_BADGE.brand}>
              <Users className="h-3.5 w-3.5" />
              Peer Q&amp;A &amp; Community Hub
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Lesson Discussions &amp; Learner Community
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Every topic includes its own Q&amp;A thread. Search active discussions below or jump
              into any lesson to ask a question or help fellow learners.
            </p>
          </div>
          <Link to="/leaderboard" className={`${CP_BTN.secondary} shrink-0`}>
            <Trophy className="h-4 w-4 text-amber-500" />
            View Leaderboard
          </Link>
        </div>

        {/* Start a discussion launcher */}
        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-800/60">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
            Jump to topic discussion:
          </div>
          <select
            value={selectedTrackId}
            onChange={(e) => setSelectedTrackId(e.target.value)}
            aria-label="Choose a track to ask a question"
            className={`${CP_INPUT} sm:max-w-xs`}
          >
            {tracks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          {selectedTrack && firstLesson && (
            <button
              type="button"
              onClick={() => navigate(`/tracks/${selectedTrack.id}/${firstLesson.id}`)}
              className={`${CP_BTN.primary} py-2 text-xs shrink-0`}
            >
              Open {selectedTrack.shortName} Q&amp;A
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search lesson Q&A threads..."
              aria-label="Search community discussions"
              className={`${CP_INPUT} pl-10`}
            />
          </div>

          {posts.length === 0 ? (
            <div className={`${CP_CARD} p-8 text-center`}>
              <MessageSquare className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600" />
              <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                No Community Questions Posted Yet
              </h2>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                CodePulse only displays authentic learner questions—no bot or placeholder threads.
                Open any lesson, scroll to the Discussion section, and post the first question.
              </p>
              <Link to="/tracks" className={`mt-4 ${CP_BTN.primary} py-2 text-xs`}>
                Browse All 68 Tracks
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {posts.map((post) => {
                const ctx = lessonLookup.get(post.lessonId);
                return (
                  <article key={post.id} className={`${CP_CARD} p-5`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {post.authorName}
                      </span>
                      {ctx && (
                        <Link
                          to={`/tracks/${ctx.track.id}/${ctx.lesson.id}`}
                          className="font-semibold text-sky-600 hover:underline dark:text-sky-400"
                        >
                          {ctx.track.shortName} &bull; {ctx.lesson.title} &rarr;
                        </Link>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {post.body}
                    </p>
                    <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {post.replies.length} {post.replies.length === 1 ? 'reply' : 'replies'} &bull;{' '}
                      {new Date(post.createdAt).toLocaleDateString()}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <aside className={`${CP_CARD} h-fit space-y-4 p-5`}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Active Local Learners
            </h2>
            <Link to="/leaderboard" className="text-xs font-semibold text-sky-600 hover:underline">
              Full Standings
            </Link>
          </div>
          {topLearners.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Create a learner account and complete Ghost-Code reps or quizzes to appear here.
            </p>
          ) : (
            <div className="space-y-2">
              {topLearners.map((learner, idx) => (
                <Link
                  key={learner.username}
                  to={`/u/${learner.username}`}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs hover:border-sky-300 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <span className="truncate font-bold text-slate-800 dark:text-slate-100">
                    #{idx + 1} {learner.displayName}
                  </span>
                  <span className="shrink-0 font-bold text-sky-600 dark:text-sky-400">
                    {learner.xp} XP
                  </span>
                </Link>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
