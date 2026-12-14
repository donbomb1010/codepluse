import { useCallback, useEffect, useState } from 'react';
import type { CertificateRecord, UserProgress, WrongAnswerEntry } from '../types/curriculum';

const STORAGE_KEY = 'codepulse_progress_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  repsByLesson: {},
  bestWpmByLesson: {},
  bestAccuracyByLesson: {},
  completedLessons: {},
  bookmarks: {},
  notesByLesson: {},
  quizScoresByLesson: {},
  wrongAnswers: {},
  totalReps: 0,
  xp: 0,
  streakDays: 0,
  lastPracticeDate: '',
  lastPracticedAtByLesson: {},
  certificatesByTrack: {},
  lastVisited: null,
  history: []
};

function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayDateKey(): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function computeNextStreak(prev: UserProgress): { streakDays: number; lastPracticeDate: string } {
  const today = todayDateKey();
  const prevDate = prev.lastPracticeDate || '';
  const prevStreak = prev.streakDays || 0;
  if (prevDate === today) {
    return { streakDays: Math.max(1, prevStreak), lastPracticeDate: today };
  }
  if (prevDate === yesterdayDateKey()) {
    return { streakDays: prevStreak + 1, lastPracticeDate: today };
  }
  return { streakDays: 1, lastPracticeDate: today };
}

export function mergeUserProgress(base: UserProgress, incoming: UserProgress): UserProgress {
  const repsByLesson: Record<string, number> = { ...base.repsByLesson };
  for (const [k, v] of Object.entries(incoming.repsByLesson || {})) {
    repsByLesson[k] = Math.max(repsByLesson[k] || 0, v);
  }

  const bestWpmByLesson: Record<string, number> = { ...base.bestWpmByLesson };
  for (const [k, v] of Object.entries(incoming.bestWpmByLesson || {})) {
    bestWpmByLesson[k] = Math.max(bestWpmByLesson[k] || 0, v);
  }

  const bestAccuracyByLesson: Record<string, number> = { ...base.bestAccuracyByLesson };
  for (const [k, v] of Object.entries(incoming.bestAccuracyByLesson || {})) {
    bestAccuracyByLesson[k] = Math.max(bestAccuracyByLesson[k] || 0, v);
  }

  const completedLessons: Record<string, boolean> = { ...base.completedLessons };
  for (const [k, v] of Object.entries(incoming.completedLessons || {})) {
    if (v) completedLessons[k] = true;
  }

  const bookmarks: Record<string, boolean> = { ...base.bookmarks };
  for (const [k, v] of Object.entries(incoming.bookmarks || {})) {
    if (v) bookmarks[k] = true;
  }

  const notesByLesson: Record<string, string> = { ...base.notesByLesson };
  for (const [k, v] of Object.entries(incoming.notesByLesson || {})) {
    if (v && !notesByLesson[k]) notesByLesson[k] = v;
  }

  const quizScoresByLesson = { ...base.quizScoresByLesson };
  for (const [k, v] of Object.entries(incoming.quizScoresByLesson || {})) {
    const cur = quizScoresByLesson[k];
    if (!cur || v.score > cur.score) {
      quizScoresByLesson[k] = v;
    }
  }

  const lastPracticedAtByLesson = {
    ...(base.lastPracticedAtByLesson || {}),
    ...(incoming.lastPracticedAtByLesson || {})
  };

  const certificatesByTrack = {
    ...(base.certificatesByTrack || {}),
    ...(incoming.certificatesByTrack || {})
  };

  return {
    ...base,
    repsByLesson,
    bestWpmByLesson,
    bestAccuracyByLesson,
    completedLessons,
    bookmarks,
    notesByLesson,
    quizScoresByLesson,
    wrongAnswers: { ...base.wrongAnswers, ...incoming.wrongAnswers },
    totalReps: Math.max(base.totalReps, incoming.totalReps),
    xp: Math.max(base.xp, incoming.xp),
    streakDays: Math.max(base.streakDays || 0, incoming.streakDays || 0),
    lastPracticeDate:
      (incoming.lastPracticeDate || '') > (base.lastPracticeDate || '')
        ? incoming.lastPracticeDate
        : base.lastPracticeDate,
    lastPracticedAtByLesson,
    certificatesByTrack,
    lastVisited: incoming.lastVisited || base.lastVisited,
    history: [...(incoming.history || []), ...(base.history || [])].slice(0, 30)
  };
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage write errors
    }
  }, [progress]);

  const recordRepetition = useCallback(
    (lessonId: string, wpm: number, accuracy: number) => {
      setProgress((prev) => {
        const currentReps = prev.repsByLesson[lessonId] || 0;
        const nextReps = currentReps + 1;
        const prevBestWpm = prev.bestWpmByLesson[lessonId] || 0;
        const prevBestAcc = prev.bestAccuracyByLesson[lessonId] || 0;
        const completed = nextReps >= 3 ? true : prev.completedLessons[lessonId];
        const streak = computeNextStreak(prev);

        return {
          ...prev,
          repsByLesson: {
            ...prev.repsByLesson,
            [lessonId]: nextReps
          },
          bestWpmByLesson: {
            ...prev.bestWpmByLesson,
            [lessonId]: Math.max(prevBestWpm, wpm)
          },
          bestAccuracyByLesson: {
            ...prev.bestAccuracyByLesson,
            [lessonId]: Math.max(prevBestAcc, accuracy)
          },
          completedLessons: {
            ...prev.completedLessons,
            [lessonId]: Boolean(completed)
          },
          lastPracticedAtByLesson: {
            ...(prev.lastPracticedAtByLesson || {}),
            [lessonId]: new Date().toISOString()
          },
          totalReps: prev.totalReps + 1,
          xp: prev.xp + (nextReps === 3 ? 50 : 20),
          streakDays: streak.streakDays,
          lastPracticeDate: streak.lastPracticeDate
        };
      });
    },
    []
  );

  const toggleCompleted = useCallback((lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [lessonId]: !prev.completedLessons[lessonId]
      }
    }));
  }, []);

  const toggleBookmark = useCallback((lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      bookmarks: {
        ...prev.bookmarks,
        [lessonId]: !prev.bookmarks[lessonId]
      }
    }));
  }, []);

  const saveNote = useCallback((lessonId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      notesByLesson: {
        ...prev.notesByLesson,
        [lessonId]: note
      }
    }));
  }, []);

  const saveQuizScore = useCallback((lessonId: string, score: number, total: number) => {
    setProgress((prev) => {
      const streak = computeNextStreak(prev);
      const passed = score >= Math.ceil(total * 0.6);
      return {
        ...prev,
        quizScoresByLesson: {
          ...prev.quizScoresByLesson,
          [lessonId]: { score, total }
        },
        completedLessons: {
          ...prev.completedLessons,
          [lessonId]: passed ? true : Boolean(prev.completedLessons[lessonId])
        },
        lastPracticedAtByLesson: {
          ...(prev.lastPracticedAtByLesson || {}),
          [lessonId]: new Date().toISOString()
        },
        xp: prev.xp + score * 5,
        streakDays: streak.streakDays,
        lastPracticeDate: streak.lastPracticeDate
      };
    });
  }, []);

  const issueCertificate = useCallback((record: CertificateRecord) => {
    setProgress((prev) => ({
      ...prev,
      certificatesByTrack: {
        ...(prev.certificatesByTrack || {}),
        [record.trackId]: record
      }
    }));
  }, []);

  const recordWrongAnswer = useCallback((entry: WrongAnswerEntry) => {
    setProgress((prev) => ({
      ...prev,
      wrongAnswers: {
        ...prev.wrongAnswers,
        [entry.questionId]: entry
      }
    }));
  }, []);

  const resolveWrongAnswer = useCallback((questionId: string) => {
    setProgress((prev) => {
      const next = { ...prev.wrongAnswers };
      delete next[questionId];
      return { ...prev, wrongAnswers: next };
    });
  }, []);

  const setLastVisited = useCallback((trackId: string, lessonId: string) => {
    setProgress((prev) => {
      const filtered = prev.history.filter((h) => h.lessonId !== lessonId);
      const nextHistory = [
        { trackId, lessonId, visitedAt: new Date().toISOString() },
        ...filtered
      ].slice(0, 30);

      return {
        ...prev,
        lastVisited: { trackId, lessonId },
        history: nextHistory
      };
    });
  }, []);

  const replaceProgress = useCallback((next: UserProgress) => {
    setProgress({ ...DEFAULT_PROGRESS, ...next });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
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
  };
}
