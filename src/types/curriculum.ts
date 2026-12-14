export type TrackCategory =
  | 'dsa'
  | 'popular'
  | 'systems'
  | 'web'
  | 'mobile'
  | 'data'
  | 'cs'
  | 'devops';

export type DifficultyLevel =
  | 'Beginner'
  | 'Elementary'
  | 'Intermediate'
  | 'Advanced'
  | 'Expert';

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
  howItWorksInternally?: string;
  importantRules: string[];
  commonMistakes?: string[];
  advantages?: string[];
  limitations?: string[];
  syntax: string;
  syntaxBreakdown?: { token: string; meaning: string }[];
  versionNotes?: string;
  terminology: { term: string; definition: string }[];
}

export interface CodeExampleItem {
  id: string;
  level: 'Basic' | 'Intermediate' | 'Advanced' | 'Real-World' | 'Common Mistake' | 'Corrected';
  title: string;
  problem?: string;
  code: string;
  expectedOutput: string;
  lineByLine: { line: string; explanation: string }[];
  observations: string[];
  complexity?: string;
}

export interface PracticeProgramItem {
  id: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  problem: string;
  code: string;
  expectedOutput: string;
  explanation: string;
}

export interface CodingExerciseItem {
  id: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  question: string;
  requirements: string[];
  constraints?: string;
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
  difficulty?: DifficultyLevel;
}

export interface MultiSelectMcqItem {
  id: string;
  question: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
  difficulty?: DifficultyLevel;
}

export interface FillBlankItem {
  id: string;
  promptWithBlank: string;
  answer: string;
  explanation: string;
  difficulty?: DifficultyLevel;
}

export interface TrueFalseItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
  difficulty?: DifficultyLevel;
}

export interface OutputPredictionItem {
  id: string;
  code: string;
  expectedOutput: string;
  explanation: string;
  difficulty?: DifficultyLevel;
}

export interface FindErrorItem {
  id: string;
  buggyCode: string;
  errorDescription: string;
  fixedCode: string;
  difficulty?: DifficultyLevel;
}

export interface TopicAssessments {
  mcqs: McqItem[];
  outputPredictions: OutputPredictionItem[];
  findErrors: FindErrorItem[];
  fillInBlanks?: FillBlankItem[];
  trueFalse?: TrueFalseItem[];
  multiSelectMcqs?: MultiSelectMcqItem[];
  shortAnswers: { question: string; sampleAnswer: string }[];
  longAnswers?: { question: string; keyPoints: string[]; sampleAnswer: string }[];
  interviewQuestions: { question: string; answer: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  overview: string;
  objectives: string[];
  requiredConcepts: string[];
  steps: string[];
  sourceCode: string;
  expectedResult: string;
  explanation: string;
  extensions: string[];
  languageLabel: string;
}

export interface ConceptLesson {
  id: string;
  slug?: string;
  stepNumber: number;
  order?: number;
  title: string;
  chapterTitle?: string;
  subtopics?: string[];
  shortSummary: string;
  difficulty: DifficultyLevel;
  levelNumber?: 1 | 2 | 3 | 4 | 5;
  estimatedMinutes: number;
  published?: boolean;
  version?: string;
  createdAt?: string;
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
  practicePrograms?: PracticeProgramItem[];
  exercises?: CodingExerciseItem[];
  assessments?: TopicAssessments;
}

export interface CurriculumModule {
  id: string;
  slug?: string;
  order?: number;
  title: string;
  description: string;
  chapterTest?: McqItem[];
  lessons: ConceptLesson[];
}

export interface Track {
  id: string;
  slug?: string;
  order?: number;
  version?: string;
  createdAt?: string;
  updatedAt?: string;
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
  projects?: ProjectItem[];
  modules: CurriculumModule[];
}

export interface LearningHistoryEntry {
  trackId: string;
  lessonId: string;
  visitedAt: string;
}

export interface WrongAnswerEntry {
  questionId: string;
  lessonId: string;
  trackId: string;
  question: string;
  selectedOption: string;
  correctOption: string;
  explanation: string;
}

export interface CertificateRecord {
  id: string;
  trackId: string;
  trackName: string;
  userName: string;
  issuedAt: string;
}

export interface UserProgress {
  repsByLesson: Record<string, number>;
  bestWpmByLesson: Record<string, number>;
  bestAccuracyByLesson: Record<string, number>;
  completedLessons: Record<string, boolean>;
  bookmarks: Record<string, boolean>;
  notesByLesson: Record<string, string>;
  quizScoresByLesson: Record<string, { score: number; total: number }>;
  wrongAnswers: Record<string, WrongAnswerEntry>;
  totalReps: number;
  xp: number;
  streakDays?: number;
  lastPracticeDate?: string;
  lastPracticedAtByLesson?: Record<string, string>;
  certificatesByTrack?: Record<string, CertificateRecord>;
  lastVisited: {
    trackId: string;
    lessonId: string;
  } | null;
  history: LearningHistoryEntry[];
}
