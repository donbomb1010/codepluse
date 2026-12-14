import React, { useEffect, useState } from 'react';
import { MessageSquare, Reply, Send, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface DiscussionReply {
  id: string;
  authorName: string;
  body: string;
  createdAt: string;
}

interface DiscussionPost {
  id: string;
  lessonId: string;
  authorName: string;
  body: string;
  createdAt: string;
  replies: DiscussionReply[];
}

const DISCUSSION_KEY = 'codepulse_discussions_v1';
const COOLDOWN_MS = 10000;

function readPosts(): Record<string, DiscussionPost[]> {
  try {
    const raw = localStorage.getItem(DISCUSSION_KEY);
    return raw ? (JSON.parse(raw) as Record<string, DiscussionPost[]>) : {};
  } catch {
    return {};
  }
}

export const LessonDiscussion: React.FC<{ lessonId: string; lessonTitle: string }> = ({
  lessonId,
  lessonTitle
}) => {
  const { user, openAuthModal } = useAuth();
  const [postsByLesson, setPostsByLesson] = useState<Record<string, DiscussionPost[]>>(() =>
    readPosts()
  );
  const [questionText, setQuestionText] = useState('');
  const [replyOpenId, setReplyOpenId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [lastPostAt, setLastPostAt] = useState(0);
  const [isAdminActive] = useState(() =>
    typeof sessionStorage !== 'undefined' && Boolean(sessionStorage.getItem('codepulse_admin_token'))
  );

  useEffect(() => {
    try {
      localStorage.setItem(DISCUSSION_KEY, JSON.stringify(postsByLesson));
    } catch {
      // Ignore storage errors
    }
  }, [postsByLesson]);

  const posts = postsByLesson[lessonId] || [];

  const handlePostQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      openAuthModal('login');
      return;
    }
    const clean = questionText.trim();
    if (clean.length < 5) {
      setNotice('Please write at least 5 characters.');
      return;
    }
    if (/(http:\/\/|https:\/\/)/i.test(clean)) {
      setNotice('Links are blocked in Q&A posts for spam protection.');
      return;
    }
    if (Date.now() - lastPostAt < COOLDOWN_MS) {
      setNotice('Please wait a few seconds before posting again.');
      return;
    }

    const newPost: DiscussionPost = {
      id: `q_${Date.now().toString(36)}`,
      lessonId,
      authorName: user.displayName,
      body: clean,
      createdAt: new Date().toISOString(),
      replies: []
    };
    setPostsByLesson((prev) => ({
      ...prev,
      [lessonId]: [newPost, ...(prev[lessonId] || [])]
    }));
    setQuestionText('');
    setNotice(null);
    setLastPostAt(Date.now());
  };

  const handleReplySubmit = (postId: string) => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    const clean = replyText.trim();
    if (clean.length < 2) return;
    if (/(http:\/\/|https:\/\/)/i.test(clean)) {
      setNotice('Links are blocked in replies for spam protection.');
      return;
    }

    setPostsByLesson((prev) => ({
      ...prev,
      [lessonId]: (prev[lessonId] || []).map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [
                ...p.replies,
                {
                  id: `r_${Date.now().toString(36)}`,
                  authorName: user.displayName,
                  body: clean,
                  createdAt: new Date().toISOString()
                }
              ]
            }
          : p
      )
    }));
    setReplyText('');
    setReplyOpenId(null);
    setNotice(null);
  };

  const handleDeletePost = (postId: string) => {
    setPostsByLesson((prev) => ({
      ...prev,
      [lessonId]: (prev[lessonId] || []).filter((p) => p.id !== postId)
    }));
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          <MessageSquare className="h-4 w-4 text-sky-600" />
          Topic Doubts &amp; Q&amp;A ({posts.length})
        </div>
        {!user && (
          <button
            type="button"
            onClick={() => openAuthModal('login')}
            className="text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
          >
            Sign in to ask
          </button>
        )}
      </div>

      <form onSubmit={handlePostQuestion} className="mt-3 space-y-2">
        <textarea
          rows={2}
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          placeholder={`Ask a question about ${lessonTitle}...`}
          aria-label={`Ask a question about ${lessonTitle}`}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-800 focus:border-sky-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
        {notice && <div className="text-[11px] font-medium text-rose-600">{notice}</div>}
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
        >
          <Send className="h-3 w-3" />
          {user ? 'Post Question' : 'Sign In & Post'}
        </button>
      </form>

      {posts.length > 0 && (
        <div className="mt-4 space-y-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-900 dark:text-white">{post.authorName}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                  {isAdminActive && (
                    <button
                      type="button"
                      onClick={() => handleDeletePost(post.id)}
                      title="Admin: delete post"
                      aria-label="Delete discussion post"
                      className="text-rose-600 hover:text-rose-800 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-1 text-slate-700 dark:text-slate-200">{post.body}</p>

              <button
                type="button"
                onClick={() => setReplyOpenId(replyOpenId === post.id ? null : post.id)}
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
              >
                <Reply className="h-3 w-3" />
                Reply ({post.replies.length})
              </button>

              {post.replies.length > 0 && (
                <div className="mt-2 space-y-1.5 border-l-2 border-sky-200 pl-3 dark:border-sky-800">
                  {post.replies.map((r) => (
                    <div key={r.id} className="text-[11px]">
                      <span className="font-bold text-slate-800 dark:text-slate-100">
                        {r.authorName}:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">{r.body}</span>
                    </div>
                  ))}
                </div>
              )}

              {replyOpenId === post.id && (
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write a helpful reply..."
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => handleReplySubmit(post.id)}
                    className="rounded-lg bg-sky-600 px-3 py-1 text-[11px] font-semibold text-white cursor-pointer"
                  >
                    Reply
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
