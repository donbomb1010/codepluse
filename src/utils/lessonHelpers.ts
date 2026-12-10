import type {
  CodeExampleItem,
  CodingExerciseItem,
  ConceptLesson,
  TopicAssessments,
  TopicExplanation,
  TopicIntroduction
} from '../types/curriculum';

export function resolveTopicIntroduction(lesson: ConceptLesson, trackName: string): TopicIntroduction {
  if (lesson.intro) return lesson.intro;
  return {
    whatIsIt: lesson.shortSummary,
    whyImportant: lesson.detailedExplanation[0] || lesson.shortSummary,
    whereUsed: lesson.realWorldUse,
    prerequisites:
      lesson.stepNumber <= 1
        ? [`Basic computer literacy; first step in ${trackName}.`]
        : [`Completion of Step ${lesson.stepNumber - 1} in ${trackName}.`]
  };
}

export function resolveTopicExplanation(lesson: ConceptLesson): TopicExplanation {
  if (lesson.explanation) return lesson.explanation;
  return {
    simpleDefinition: lesson.shortSummary,
    detailedExplanation: lesson.detailedExplanation,
    howItWorks:
      lesson.detailedExplanation[1] ||
      lesson.detailedExplanation[0] ||
      'Follow the syntax pattern shown in the code workspace and observe how each line transforms state.',
    importantRules: lesson.keyTakeaways,
    syntax: lesson.code,
    terminology: lesson.keyTakeaways.slice(0, 3).map((point, idx) => ({
      term: `Rule ${idx + 1}`,
      definition: point
    }))
  };
}

export function resolveExamples(lesson: ConceptLesson): CodeExampleItem[] {
  if (lesson.examples && lesson.examples.length > 0) return lesson.examples;
  const codeLines = lesson.code.split('\n').filter((l) => l.trim().length > 0);
  return [
    {
      id: `${lesson.id}-ex-1`,
      level: 'Basic',
      title: `${lesson.title} — Reference Example`,
      code: lesson.code,
      expectedOutput: lesson.expectedOutput,
      lineByLine: codeLines.slice(0, 6).map((line) => ({
        line: line.trim(),
        explanation: `Executes step: ${line.trim()}`
      })),
      observations: lesson.keyTakeaways
    }
  ];
}

export function resolveExercises(lesson: ConceptLesson): CodingExerciseItem[] {
  return lesson.exercises || [];
}

export function resolveAssessments(lesson: ConceptLesson): TopicAssessments | null {
  return lesson.assessments || null;
}
