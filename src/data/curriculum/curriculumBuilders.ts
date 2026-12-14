import type {
  CodingExerciseItem,
  ConceptLesson,
  CurriculumModule,
  DifficultyLevel,
  ProjectItem,
  TopicAssessments
} from '../../types/curriculum';
import type { LessonEnrichment } from './enrichDsa';

export interface CompactTopicSpec {
  id: string;
  stepNumber: number;
  title: string;
  chapterTitle: string;
  subtopics: string[];
  shortSummary: string;
  difficulty: DifficultyLevel;
  estimatedMinutes?: number;
  explanation: [string, string];
  keyTakeaways: [string, string];
  realWorldUse: string;
  code: string;
  expectedOutput: string;
  mcqs: Array<{
    q: string;
    opts: string[];
    ans: number;
    exp: string;
  }>;
  exercise?: Omit<CodingExerciseItem, 'id'>;
}

export interface TrackCompletionBundle {
  lessonPatches?: Record<string, LessonEnrichment>;
  extraModules?: CurriculumModule[];
  projects?: ProjectItem[];
}

export function buildAssessments(
  prefix: string,
  items: Array<{ q: string; opts: string[]; ans: number; exp: string }>
): TopicAssessments {
  return {
    mcqs: items.map((m, idx) => ({
      id: `${prefix}-mcq-${idx + 1}`,
      question: m.q,
      options: m.opts,
      correctIndex: m.ans,
      explanation: m.exp
    })),
    outputPredictions: [],
    findErrors: [],
    shortAnswers: [],
    interviewQuestions: []
  };
}

export function buildCompactModule(
  moduleId: string,
  title: string,
  description: string,
  languageLabel: string,
  runnerKind: ConceptLesson['runnerKind'],
  specs: CompactTopicSpec[]
): CurriculumModule {
  return {
    id: moduleId,
    title,
    description,
    lessons: specs.map((s) => ({
      id: s.id,
      stepNumber: s.stepNumber,
      title: s.title,
      chapterTitle: s.chapterTitle,
      subtopics: s.subtopics,
      shortSummary: s.shortSummary,
      difficulty: s.difficulty,
      levelNumber:
        s.difficulty === 'Beginner'
          ? 1
          : s.difficulty === 'Elementary'
          ? 2
          : s.difficulty === 'Intermediate'
          ? 3
          : 4,
      estimatedMinutes: s.estimatedMinutes ?? 7,
      detailedExplanation: s.explanation,
      keyTakeaways: s.keyTakeaways,
      realWorldUse: s.realWorldUse,
      languageLabel,
      runnerKind,
      code: s.code,
      expectedOutput: s.expectedOutput,
      exercises: s.exercise ? [{ id: `ex-${s.id}`, ...s.exercise }] : undefined,
      assessments: buildAssessments(s.id, s.mcqs)
    }))
  };
}
