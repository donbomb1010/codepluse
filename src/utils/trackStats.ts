import type { ConceptLesson, DifficultyLevel, Track } from '../types/curriculum';

export interface TrackMetrics {
  moduleCount: number;
  topicCount: number;
  mcqCount: number;
  exerciseCount: number;
  programCount: number;
  projectCount: number;
  totalMinutes: number;
  primaryDifficulty: DifficultyLevel;
  honestStatus: 'Complete' | 'In Progress' | 'Starter';
  honestBadge: string;
}

export function pluralize(count: number, singular: string, plural?: string): string {
  const form = count === 1 ? singular : plural || `${singular}s`;
  return `${count} ${form}`;
}

export function getTrackLessons(track: Track): ConceptLesson[] {
  return track.modules.flatMap((m) => m.lessons);
}

const DIFFICULTY_RANK: Record<DifficultyLevel, number> = {
  Beginner: 1,
  Elementary: 2,
  Intermediate: 3,
  Advanced: 4,
  Expert: 5
};

const LANGUAGE_TRACK_IDS = new Set([
  'c', 'cpp', 'csharp', 'python', 'java', 'javascript', 'typescript',
  'go', 'rust', 'kotlin', 'swift', 'php', 'ruby', 'dart',
  'r', 'scala', 'perl', 'lua', 'assembly', 'matlab', 'julia', 'objective-c'
]);

const MOBILE_TRACK_IDS = new Set([
  'flutter', 'react-native', 'android', 'jetpack-compose', 'ios', 'swiftui'
]);

export function getRequiredTopicCount(track: Track): number {
  if (track.id === 'dsa') return 40;
  if (LANGUAGE_TRACK_IDS.has(track.id)) return 35;
  if (MOBILE_TRACK_IDS.has(track.id)) return 28;
  if (track.category === 'web') return 28;
  if (track.category === 'data') return 25;
  return 22;
}

export function getTrackMetrics(track: Track): TrackMetrics {
  const lessons = getTrackLessons(track);
  const moduleCount = track.modules.length;
  const topicCount = lessons.length;
  const requiredTopics = getRequiredTopicCount(track);

  const mcqCount =
    lessons.reduce((sum, l) => sum + (l.assessments?.mcqs?.length || 0), 0) +
    track.modules.reduce((sum, m) => sum + (m.chapterTest?.length || 0), 0) +
    (track.finalAssessment?.length || 0);

  const exerciseCount = lessons.reduce((sum, l) => sum + (l.exercises?.length || 0), 0);
  const programCount = lessons.reduce((sum, l) => sum + (l.practicePrograms?.length || 0), 0);
  const projectCount = track.projects?.length || 0;
  const totalMinutes = lessons.reduce((sum, l) => sum + (l.estimatedMinutes || 4), 0);

  // Average difficulty
  let primaryDifficulty: DifficultyLevel = 'Beginner';
  if (lessons.length > 0) {
    const avg =
      lessons.reduce((sum, l) => sum + (DIFFICULTY_RANK[l.difficulty] || 1), 0) / lessons.length;
    if (avg >= 4.2) primaryDifficulty = 'Expert';
    else if (avg >= 3.4) primaryDifficulty = 'Advanced';
    else if (avg >= 2.4) primaryDifficulty = 'Intermediate';
    else if (avg >= 1.6) primaryDifficulty = 'Elementary';
    else primaryDifficulty = 'Beginner';
  }

  // Honest completeness against full syllabus standards
  const everyTopicHasQuiz =
    topicCount > 0 && lessons.every((l) => (l.assessments?.mcqs?.length || 0) >= 5);
  const everyTopicHasPractice =
    topicCount > 0 &&
    lessons.every((l) => (l.exercises?.length || 0) + (l.practicePrograms?.length || 0) >= 1);

  let honestStatus: TrackMetrics['honestStatus'] = 'Starter';
  let honestBadge = `Starter · ${pluralize(topicCount, 'topic')}`;

  if (
    topicCount >= requiredTopics &&
    everyTopicHasQuiz &&
    everyTopicHasPractice &&
    projectCount >= 1
  ) {
    honestStatus = 'Complete';
    honestBadge = `Complete · ${pluralize(topicCount, 'topic')}`;
  } else if (topicCount >= 8) {
    honestStatus = 'In Progress';
    honestBadge = `In Progress · ${topicCount}/${requiredTopics} topics`;
  }

  return {
    moduleCount,
    topicCount,
    mcqCount,
    exerciseCount,
    programCount,
    projectCount,
    totalMinutes,
    primaryDifficulty,
    honestStatus,
    honestBadge
  };
}

export function getCatalogTotals(tracks: Track[]) {
  let totalModules = 0;
  let totalTopics = 0;
  let totalMcqs = 0;
  let totalExercises = 0;
  let totalPrograms = 0;
  let totalProjects = 0;
  let completeTracks = 0;

  for (const track of tracks) {
    const m = getTrackMetrics(track);
    totalModules += m.moduleCount;
    totalTopics += m.topicCount;
    totalMcqs += m.mcqCount;
    totalExercises += m.exerciseCount;
    totalPrograms += m.programCount;
    totalProjects += m.projectCount;
    if (m.honestStatus === 'Complete') completeTracks++;
  }

  return {
    totalTracks: tracks.length,
    totalModules,
    totalTopics,
    totalMcqs,
    totalExercises,
    totalPrograms,
    totalProjects,
    completeTracks
  };
}
