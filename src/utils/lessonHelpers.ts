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
    whyImportant:
      lesson.detailedExplanation[0] ||
      `${lesson.title} is an essential building block in ${trackName} development.`,
    whereUsed: lesson.realWorldUse,
    prerequisites:
      lesson.stepNumber <= 1
        ? [`Basic familiarity with programming concepts; entry point for ${trackName}.`]
        : [`Recommended after completing Topic ${lesson.stepNumber - 1} in ${trackName}.`]
  };
}

function extractDistinctTerms(lesson: ConceptLesson): { term: string; definition: string }[] {
  const subs = lesson.subtopics || [];
  if (subs.length > 0) {
    return subs.slice(0, 4).map((sub) => ({
      term: sub,
      definition: `Core concept covered in ${lesson.title} (${lesson.languageLabel}).`
    }));
  }
  return [];
}

export function resolveTopicExplanation(lesson: ConceptLesson): TopicExplanation {
  if (lesson.explanation) return lesson.explanation;
  return {
    simpleDefinition: lesson.shortSummary,
    detailedExplanation: lesson.detailedExplanation,
    howItWorks:
      lesson.detailedExplanation[1] ||
      `Study the ${lesson.languageLabel} syntax below and trace how inputs produce the expected output.`,
    importantRules: lesson.keyTakeaways,
    syntax: lesson.code,
    terminology: extractDistinctTerms(lesson)
  };
}

function explainCodeLine(rawLine: string, languageLabel: string): string {
  const line = rawLine.trim();
  if (line.startsWith('//') || line.startsWith('# ') || line.startsWith('--')) {
    return 'Inline comment documenting behavior for developers.';
  }
  if (/^#include/.test(line)) {
    return 'Preprocessor directive importing standard C/C++ header declarations.';
  }
  if (/^import\b/.test(line)) {
    return `Imports external module or library symbols into ${languageLabel}.`;
  }
  if (/^(function|def|fn|func|void|int|public)\b/.test(line) && line.includes('(')) {
    return `Declares function/method signature and parameter contract in ${languageLabel}.`;
  }
  if (/^(class|struct|interface|record|sealed|data class)\b/.test(line)) {
    return `Defines a composite type or data model structure.`;
  }
  if (/^(for|while)\b/.test(line)) {
    return 'Iterates repeatedly while the loop condition holds true.';
  }
  if (/^if\b|^else\b|^switch\b|^match\b/.test(line)) {
    return 'Evaluates conditional branch logic to control execution path.';
  }
  if (/^return\b/.test(line)) {
    return 'Returns the computed value back to the caller (or exits the function).';
  }
  if (/console\.log|print\(|println|printf|fmt\.Println|System\.out|NSLog|echo\b|puts\b/.test(line)) {
    return 'Writes evaluated expression results to standard output.';
  }
  if (/^(CREATE TABLE|INSERT INTO|SELECT|UPDATE|DELETE|FROM|WHERE|JOIN|GROUP BY|ORDER BY)/i.test(line)) {
    return `SQL clause specifying schema or relational query operation.`;
  }
  if (line.includes('=') && !line.includes('==')) {
    return 'Binds or updates a variable with the evaluated right-hand expression.';
  }
  if (line === '}' || line === '};' || line === ']' || line === ')') {
    return 'Closes the current lexical block or expression scope.';
  }
  return `Evaluates ${languageLabel} expression in sequence.`;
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
      lineByLine: codeLines.slice(0, 8).map((line) => ({
        line: line.trim(),
        explanation: explainCodeLine(line, lesson.languageLabel)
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
