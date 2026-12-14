import type {
  CodingExerciseItem,
  ConceptLesson,
  CurriculumModule,
  DifficultyLevel,
  OutputPreviewKind,
  ProjectItem
} from '../../types/curriculum';
import type { TrackCompletionBundle } from './curriculumBuilders';

export interface RichTopicInput {
  id: string;
  title: string;
  chapterTitle: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  subtopics: string[];
  shortSummary: string;
  whyImportant: string;
  realWorldUse: string;
  previewKind?: OutputPreviewKind;
  mobileTemplate?: string;
  prerequisites?: string[];
  explanation: string[];
  howItWorks: string;
  syntax: string;
  keyRules: string[];
  commonMistakes: string[];
  terminology: Array<{ term: string; definition: string }>;
  code: string;
  expectedOutput: string;
  lineByLine: Array<{ line: string; explanation: string }>;
  exercise: {
    title: string;
    question: string;
    requirements: string[];
    inputFormat?: string;
    outputFormat?: string;
    starterCode: string;
    hint: string;
    testCases: Array<{ input: string; expectedOutput: string }>;
    solutionCode: string;
    solutionExplanation: string;
  };
  mcqs: Array<{
    q: string;
    opts: [string, string, string, string];
    ans: number;
    exp: string;
  }>;
  relatedTopicIds?: string[];
}

export interface RichModuleInput {
  id: string;
  title: string;
  description: string;
  topics: RichTopicInput[];
}

export function buildRichCourseModules(
  languageLabel: string,
  runnerKind: ConceptLesson['runnerKind'],
  modules: RichModuleInput[]
): CurriculumModule[] {
  let stepCounter = 1;

  return modules.map((mod) => ({
    id: mod.id,
    title: mod.title,
    description: mod.description,
    lessons: mod.topics.map((t): ConceptLesson => {
      const stepNumber = stepCounter++;
      const exercises: CodingExerciseItem[] = [
        {
          id: `ex-${t.id}`,
          difficulty:
            t.difficulty === 'Beginner' || t.difficulty === 'Elementary'
              ? 'Beginner'
              : t.difficulty === 'Intermediate'
              ? 'Intermediate'
              : 'Advanced',
          title: t.exercise.title,
          question: t.exercise.question,
          requirements: t.exercise.requirements,
          inputFormat: t.exercise.inputFormat || 'Standard input or predefined constants inside main.',
          outputFormat: t.exercise.outputFormat || 'Exact formatted output matching expected test cases.',
          starterCode: t.exercise.starterCode,
          testCases: t.exercise.testCases,
          hint: t.exercise.hint,
          solutionCode: t.exercise.solutionCode,
          solutionExplanation: t.exercise.solutionExplanation
        }
      ];

      return {
        id: t.id,
        stepNumber,
        title: t.title,
        chapterTitle: t.chapterTitle,
        subtopics: t.subtopics,
        shortSummary: t.shortSummary,
        difficulty: t.difficulty,
        levelNumber:
          t.difficulty === 'Beginner'
            ? 1
            : t.difficulty === 'Elementary'
            ? 2
            : t.difficulty === 'Intermediate'
            ? 3
            : t.difficulty === 'Advanced'
            ? 4
            : 5,
        estimatedMinutes: t.estimatedMinutes,
        published: true,
        detailedExplanation: t.explanation,
        keyTakeaways: t.keyRules,
        realWorldUse: t.realWorldUse,
        previewKind:
          t.previewKind ??
          (runnerKind === 'html'
            ? 'mobile-html'
            : runnerKind === 'css'
            ? 'mobile-css'
            : runnerKind === 'flutter' && t.mobileTemplate
            ? 'mobile-flutter'
            : runnerKind === 'rn' && t.mobileTemplate
            ? 'mobile-rn'
            : runnerKind === 'sql'
            ? 'sql-table'
            : undefined),
        mobileTemplate: t.mobileTemplate,
        languageLabel,
        runnerKind,
        code: t.code,
        starterCode: t.exercise.starterCode,
        expectedOutput: t.expectedOutput,
        relatedTopicIds: t.relatedTopicIds,
        intro: {
          whatIsIt: t.shortSummary,
          whyImportant: t.whyImportant,
          whereUsed: t.realWorldUse,
          prerequisites:
            t.prerequisites && t.prerequisites.length > 0
              ? t.prerequisites
              : stepNumber === 1
              ? [`No prior ${languageLabel} knowledge needed; start here.`]
              : [`Builds directly on previous ${languageLabel} foundations.`]
        },
        explanation: {
          simpleDefinition: t.shortSummary,
          detailedExplanation: t.explanation,
          howItWorks: t.howItWorks,
          importantRules: t.keyRules,
          commonMistakes: t.commonMistakes,
          syntax: t.syntax,
          terminology: t.terminology
        },
        examples: [
          {
            id: `${t.id}-ex-1`,
            level:
              t.difficulty === 'Beginner' || t.difficulty === 'Elementary'
                ? 'Basic'
                : t.difficulty === 'Intermediate'
                ? 'Intermediate'
                : 'Advanced',
            title: `${t.title} — Complete Walkthrough`,
            code: t.code,
            expectedOutput: t.expectedOutput,
            lineByLine: t.lineByLine,
            observations: t.keyRules
          }
        ],
        exercises,
        assessments: {
          mcqs: t.mcqs.map((m, idx) => ({
            id: `${t.id}-mcq-${idx + 1}`,
            question: m.q,
            options: m.opts,
            correctIndex: m.ans,
            explanation: m.exp,
            difficulty: t.difficulty
          })),
          outputPredictions: [],
          findErrors: [],
          shortAnswers: [],
          interviewQuestions: []
        }
      };
    })
  }));
}

export interface FullCourseReplacement {
  modules: CurriculumModule[];
  projects?: ProjectItem[];
}

export type BatchCourseMap = Record<string, FullCourseReplacement>;

export function emptyBundleFromReplacement(): TrackCompletionBundle {
  return {};
}
