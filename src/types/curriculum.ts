export type TrackCategory =
  | 'dsa'
  | 'popular'
  | 'systems'
  | 'web'
  | 'mobile'
  | 'data'
  | 'cs'
  | 'devops';

export type VisualizerType =
  | 'bubble-sort'
  | 'selection-sort'
  | 'insertion-sort'
  | 'merge-sort'
  | 'quick-sort'
  | 'binary-search'
  | 'stack'
  | 'queue'
  | 'linked-list'
  | 'bst'
  | 'none';

export type OutputPreviewKind =
  | 'console'
  | 'mobile-html'
  | 'mobile-css'
  | 'mobile-flutter'
  | 'mobile-rn'
  | 'sql-table';

export interface CodeVariant {
  id: string;
  label: string;
  code: string;
  expectedOutput: string;
}

export interface TopicIntroduction {
  whatIsIt: string;
  whyImportant: string;
  whereUsed: string;
  prerequisites: string[];
}

export interface TopicExplanation {
  simpleDefinition: string;
  detailedExplanation: string[];
  howItWorks: string;
  importantRules: string[];
  syntax: string;
  terminology: { term: string; definition: string }[];
}

export interface CodeExampleItem {
  id: string;
  level: 'Basic' | 'Intermediate' | 'Real-World';
  title: string;
  code: string;
  expectedOutput: string;
  lineByLine: { line: string; explanation: string }[];
  observations: string[];
}

export interface CodingExerciseItem {
  id: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  question: string;
  requirements: string[];
  inputFormat: string;
  outputFormat: string;
  starterCode: string;
  testCases: { input: string; expectedOutput: string }[];
  hint: string;
  solutionCode: string;
  solutionExplanation: string;
}

export interface McqItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OutputPredictionItem {
  id: string;
  code: string;
  expectedOutput: string;
  explanation: string;
}

export interface FindErrorItem {
  id: string;
  buggyCode: string;
  errorDescription: string;
  fixedCode: string;
}

export interface TopicAssessments {
  mcqs: McqItem[];
  outputPredictions: OutputPredictionItem[];
  findErrors: FindErrorItem[];
  shortAnswers: { question: string; sampleAnswer: string }[];
  interviewQuestions: { question: string; answer: string }[];
}

export interface ConceptLesson {
  id: string;
  stepNumber: number;
  title: string;
  chapterTitle?: string;
  subtopics?: string[];
  shortSummary: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  published?: boolean;
  updatedAt?: string;
  detailedExplanation: string[];
  keyTakeaways: string[];
  complexity?: {
    time: string;
    space: string;
  };
  realWorldUse: string;
  visualizer?: VisualizerType;
  previewKind?: OutputPreviewKind;
  mobileTemplate?: string;
  languageLabel: string;
  runnerKind: 'js' | 'ts' | 'html' | 'css' | 'sql' | 'flutter' | 'rn' | 'simulated';
  code: string;
  starterCode?: string;
  expectedOutput: string;
  variants?: Record<string, CodeVariant>;
  relatedTopicIds?: string[];
  recommendedNextIds?: string[];
  intro?: TopicIntroduction;
  explanation?: TopicExplanation;
  examples?: CodeExampleItem[];
  exercises?: CodingExerciseItem[];
  assessments?: TopicAssessments;
}

export interface CurriculumModule {
  id: string;
  title: string;
  description: string;
  chapterTest?: McqItem[];
  lessons: ConceptLesson[];
}

export interface Track {
  id: string;
  name: string;
  shortName: string;
  courseTitle?: string;
  tagline: string;
  category: TrackCategory;
  badge: string;
  description: string;
  highlights: string[];
  published?: boolean;
  finalAssessment?: McqItem[];
  modules: CurriculumModule[];
}

export interface LearningHistoryEntry {
  trackId: string;
  lessonId: string;
  visitedAt: string;
}

export interface UserProgress {
  repsByLesson: Record<string, number>;
  bestWpmByLesson: Record<string, number>;
  bestAccuracyByLesson: Record<string, number>;
  completedLessons: Record<string, boolean>;
  bookmarks: Record<string, boolean>;
  notesByLesson: Record<string, string>;
  quizScoresByLesson: Record<string, { score: number; total: number }>;
  totalReps: number;
  xp: number;
  lastVisited: {
    trackId: string;
    lessonId: string;
  } | null;
  history: LearningHistoryEntry[];
}
