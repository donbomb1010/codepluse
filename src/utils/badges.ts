import type { UserProgress } from '../types/curriculum';

export function computeEarnedBadges(progress: UserProgress, completedCount: number) {
  return [
    {
      id: 'first-rep',
      title: 'First Syntax Rep',
      detail: 'Complete at least 1 practice repetition',
      unlocked: progress.totalReps >= 1
    },
    {
      id: 'mastery-builder',
      title: 'Topic Master',
      detail: 'Complete 3 or more topics',
      unlocked: completedCount >= 3
    },
    {
      id: 'streak-3',
      title: '3-Day Consistency',
      detail: 'Build a 3-day learning streak',
      unlocked: (progress.streakDays || 0) >= 3
    },
    {
      id: 'xp-500',
      title: '500 XP Club',
      detail: 'Earn 500+ total XP across coding reps and quizzes',
      unlocked: progress.xp >= 500
    },
    {
      id: 'quiz-ace',
      title: 'Quiz Achiever',
      detail: 'Pass at least 2 topic quizzes with 60%+',
      unlocked:
        Object.values(progress.quizScoresByLesson).filter(
          (q) => q.total > 0 && q.score >= Math.ceil(q.total * 0.6)
        ).length >= 2
    },
    {
      id: 'note-taker',
      title: 'Active Note-Taker',
      detail: 'Save personal study notes on at least 1 topic',
      unlocked: Object.values(progress.notesByLesson).filter((n) => n.trim().length > 0).length >= 1
    }
  ];
}
