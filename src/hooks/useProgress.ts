import { useCallback, useEffect, useState } from 'react';
import type { UserProgress, WrongAnswerEntry } from '../types/curriculum';

const STORAGE_KEY = 'codepulse_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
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
  lastVisited: null,
  history: []
};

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
          totalReps: prev.totalReps + 1,
          xp: prev.xp + (nextReps === 3 ? 50 : 20)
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
    setProgress((prev) => ({
      ...prev,
      quizScoresByLesson: {
        ...prev.quizScoresByLesson,
        [lessonId]: { score, total }
      },
      completedLessons: {
        ...prev.completedLessons,
        [lessonId]: score >= Math.ceil(total * 0.6) ? true : Boolean(prev.completedLessons[lessonId])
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
    recordWrongAnswer,
    resolveWrongAnswer,
    setLastVisited,
    resetProgress
  };
}
