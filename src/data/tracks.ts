import { cAndCppTracks } from './curriculum/cAndCpp';
import { javaAndPythonTracks } from './curriculum/javaAndPython';
import { jsAndTsTracks } from './curriculum/jsAndTs';
import { dartAndFlutterTracks } from './curriculum/dartAndFlutter';
import { moreLanguageTracks } from './curriculum/moreLanguages';
import { webFrameworkTracks } from './curriculum/webFrameworks';
import { mobileAndDatabaseTracks } from './curriculum/mobileAndDatabases';
import { csSubjectTracks } from './curriculum/csSubjects';
import { additionalLanguageAndDomainTracks } from './curriculum/additionalTracks';
import { MOBILE_SCRIPTS_COMPLETIONS } from './curriculum/completeMobileAndScripts';
import { SYSTEMS_MOBILE_COMPLETIONS } from './curriculum/completeSystemsAndMobile';
import {
  WEB_BACKEND_COMPLETIONS,
  applyTrackBundles
} from './curriculum/completeWebAndBackend';
import { DATA_DEVOPS_COMPLETIONS } from './curriculum/completeDataAndDevops';
import { CS_SUBJECTS_COMPLETIONS } from './curriculum/completeCsSubjects';
import type { TrackCompletionBundle } from './curriculum/curriculumBuilders';
import { extraDsaModules } from './curriculum/dsaExpanded';
import { DSA_LESSON_ENRICHMENTS, DSA_PROJECTS, type LessonEnrichment } from './curriculum/enrichDsa';
import {
  EXTRA_MODULES_BY_LANG_TRACK,
  EXTRA_PROJECTS_BY_LANG,
  LANG_EXISTING_ENRICHMENTS
} from './curriculum/enrichLanguagesTop10';
import {
  EXTRA_WEB_MOBILE_DB_MODULES,
  EXTRA_WEB_MOBILE_DB_PROJECTS,
  WEB_MOBILE_DB_EXISTING_ENRICHMENTS
} from './curriculum/enrichWebMobileDbTop10';
import { PROJECTS_BY_TRACK } from './curriculum/projectsLibrary';
import type { FullCourseReplacement } from './curriculum/richTopicBuilder';
import { batch1CCourse } from './curriculum/batches/batch1C';
import { batch1CppCourse } from './curriculum/batches/batch1Cpp';
import { batch1CsharpCourse } from './curriculum/batches/batch1Csharp';
import { batch1PythonCourse } from './curriculum/batches/batch1Python';
import { batch1JavaCourse } from './curriculum/batches/batch1Java';
import { batch1JavaScriptCourse } from './curriculum/batches/batch1JavaScript';
import { batch2TypeScriptCourse } from './curriculum/batches/batch2TypeScript';
import { batch2GoCourse } from './curriculum/batches/batch2Go';
import { batch2RustCourse } from './curriculum/batches/batch2Rust';
import { batch2KotlinCourse } from './curriculum/batches/batch2Kotlin';
import { batch2SwiftCourse } from './curriculum/batches/batch2Swift';
import { batch2PhpCourse } from './curriculum/batches/batch2Php';
import { batch2RubyCourse } from './curriculum/batches/batch2Ruby';
import { batch2DartCourse } from './curriculum/batches/batch2Dart';
import { batch2RCourse } from './curriculum/batches/batch2R';
import { batch2ScalaCourse } from './curriculum/batches/batch2Scala';
import { batch2PerlCourse } from './curriculum/batches/batch2Perl';
import { batch2LuaCourse } from './curriculum/batches/batch2Lua';
import { batch2JuliaCourse } from './curriculum/batches/batch2Julia';
import { batch2MatlabCourse } from './curriculum/batches/batch2Matlab';
import { batch2ObjCCourse } from './curriculum/batches/batch2ObjC';
import { batch2AssemblyCourse } from './curriculum/batches/batch2Assembly';
import { batch3Html5Course } from './curriculum/batches/batch3Html5';
import { batch3Css3Course } from './curriculum/batches/batch3Css3';
import { batch3AccessibilityCourse } from './curriculum/batches/batch3Accessibility';
import { batch3WebApisCourse } from './curriculum/batches/batch3WebApis';
import { batch3ReactCourse } from './curriculum/batches/batch3React';
import { batch3NextjsCourse } from './curriculum/batches/batch3Nextjs';
import { batch3VueCourse } from './curriculum/batches/batch3Vue';
import { batch3AngularCourse } from './curriculum/batches/batch3Angular';
import { batch3TailwindCourse } from './curriculum/batches/batch3Tailwind';
import { batch3BootstrapCourse } from './curriculum/batches/batch3Bootstrap';
import { batch3SvelteCourse } from './curriculum/batches/batch3Svelte';
import { batch3SassCourse } from './curriculum/batches/batch3Sass';
import { batch3NodejsCourse } from './curriculum/batches/batch3Nodejs';
import { batch3ExpressCourse } from './curriculum/batches/batch3Express';
import { batch4FlutterCourse } from './curriculum/batches/batch4Flutter';
import { batch4ReactNativeCourse } from './curriculum/batches/batch4ReactNative';
import { batch4AndroidCourse } from './curriculum/batches/batch4Android';
import { batch4JetpackComposeCourse } from './curriculum/batches/batch4JetpackCompose';
import { batch4IosCourse } from './curriculum/batches/batch4Ios';
import { batch4SwiftUICourse } from './curriculum/batches/batch4SwiftUI';
import { batch5SqlCourse } from './curriculum/batches/batch5Sql';
import { batch5SqliteCourse } from './curriculum/batches/batch5Sqlite';
import { batch5MysqlCourse } from './curriculum/batches/batch5Mysql';
import { batch5PostgresqlCourse } from './curriculum/batches/batch5Postgresql';
import { batch5OracleCourse } from './curriculum/batches/batch5Oracle';
import { batch5MongodbCourse } from './curriculum/batches/batch5Mongodb';
import { batch5FirebaseCourse } from './curriculum/batches/batch5Firebase';
import { batch5RedisCourse } from './curriculum/batches/batch5Redis';
import { batch6DsaCourse } from './curriculum/batches/batch6Dsa';
import { batch6DataStructuresCourse } from './curriculum/batches/batch6DataStructures';
import { batch6AlgorithmsCourse } from './curriculum/batches/batch6Algorithms';
import { batch6DbmsCourse } from './curriculum/batches/batch6Dbms';
import { batch6OsCourse } from './curriculum/batches/batch6Os';
import { batch6NetworksCourse } from './curriculum/batches/batch6Networks';
import { batch6OopCourse } from './curriculum/batches/batch6Oop';
import { batch6SoftwareEngCourse } from './curriculum/batches/batch6SoftwareEng';
import { batch6ArchCourse } from './curriculum/batches/batch6Arch';
import { batch6SystemDesignCourse } from './curriculum/batches/batch6SystemDesign';
import { batch6ProblemSolvingCourse } from './curriculum/batches/batch6ProblemSolving';
import { batch6CompetitiveCourse } from './curriculum/batches/batch6Competitive';
import { batch6CybersecurityCourse } from './curriculum/batches/batch6Cybersecurity';
import { batch6ComputerFundamentalsCourse } from './curriculum/batches/batch6ComputerFundamentals';
import { batch7GitCourse } from './curriculum/batches/batch7Git';
import { batch7LinuxCourse } from './curriculum/batches/batch7Linux';
import { batch7BashCourse } from './curriculum/batches/batch7Bash';
import { batch7DockerCourse } from './curriculum/batches/batch7Docker';
import type { ConceptLesson, Track, TrackCategory } from '../types/curriculum';

const ALL_LESSON_ENRICHMENTS: Record<string, LessonEnrichment> = {
  ...DSA_LESSON_ENRICHMENTS,
  ...LANG_EXISTING_ENRICHMENTS,
  ...WEB_MOBILE_DB_EXISTING_ENRICHMENTS
};

const enrichedDsaTrack: Track = {
  ...csSubjectTracks[0],
  badge: '26 Topics • All DS & Algos',
  modules: [...csSubjectTracks[0].modules, ...extraDsaModules]
};

const rawTracks: Track[] = [
  enrichedDsaTrack,
  ...dartAndFlutterTracks,
  ...javaAndPythonTracks,
  ...jsAndTsTracks,
  ...cAndCppTracks,
  ...moreLanguageTracks,
  ...webFrameworkTracks,
  ...mobileAndDatabaseTracks,
  ...csSubjectTracks.slice(1),
  ...additionalLanguageAndDomainTracks
];

function enrichLesson(lesson: ConceptLesson): ConceptLesson {
  const patch = ALL_LESSON_ENRICHMENTS[lesson.id];
  if (!patch) return lesson;
  return {
    ...lesson,
    exercises:
      patch.exercises && patch.exercises.length > 0
        ? [...(lesson.exercises || []), ...patch.exercises]
        : lesson.exercises,
    assessments: patch.assessments
      ? {
          mcqs:
            lesson.assessments?.mcqs && lesson.assessments.mcqs.length > 0
              ? lesson.assessments.mcqs
              : patch.assessments.mcqs,
          outputPredictions:
            lesson.assessments?.outputPredictions && lesson.assessments.outputPredictions.length > 0
              ? lesson.assessments.outputPredictions
              : patch.assessments.outputPredictions,
          findErrors:
            lesson.assessments?.findErrors && lesson.assessments.findErrors.length > 0
              ? lesson.assessments.findErrors
              : patch.assessments.findErrors,
          fillInBlanks: lesson.assessments?.fillInBlanks,
          trueFalse: lesson.assessments?.trueFalse,
          multiSelectMcqs: lesson.assessments?.multiSelectMcqs,
          shortAnswers:
            lesson.assessments?.shortAnswers && lesson.assessments.shortAnswers.length > 0
              ? lesson.assessments.shortAnswers
              : patch.assessments.shortAnswers,
          longAnswers: lesson.assessments?.longAnswers,
          interviewQuestions:
            lesson.assessments?.interviewQuestions && lesson.assessments.interviewQuestions.length > 0
              ? lesson.assessments.interviewQuestions
              : patch.assessments.interviewQuestions
        }
      : lesson.assessments
  };
}

const ALL_68_TRACK_BUNDLES: Record<string, TrackCompletionBundle> = {
  ...SYSTEMS_MOBILE_COMPLETIONS,
  ...MOBILE_SCRIPTS_COMPLETIONS,
  ...WEB_BACKEND_COMPLETIONS,
  ...DATA_DEVOPS_COMPLETIONS,
  ...CS_SUBJECTS_COMPLETIONS
};

const baseBuiltTracks: Track[] = rawTracks.map((track, idx) => {
  const extraModules = [
    ...(EXTRA_MODULES_BY_LANG_TRACK[track.id] || []),
    ...(EXTRA_WEB_MOBILE_DB_MODULES[track.id] || [])
  ];
  const mergedModules = [...track.modules, ...extraModules].map((mod) => ({
    ...mod,
    lessons: mod.lessons.map(enrichLesson)
  }));

  const extraProjects =
    track.id === 'dsa'
      ? DSA_PROJECTS
      : EXTRA_PROJECTS_BY_LANG[track.id] || EXTRA_WEB_MOBILE_DB_PROJECTS[track.id] || [];
  const baseProjects = PROJECTS_BY_TRACK[track.id] || track.projects || [];

  return {
    ...track,
    slug: track.slug || track.id,
    order: track.order ?? idx + 1,
    version: track.version || '2.0.0',
    published: track.published ?? true,
    modules: mergedModules,
    projects: [...baseProjects, ...extraProjects]
  };
});

const BATCH_COURSE_REPLACEMENTS: Record<string, FullCourseReplacement> = {
  c: batch1CCourse,
  cpp: batch1CppCourse,
  csharp: batch1CsharpCourse,
  python: batch1PythonCourse,
  java: batch1JavaCourse,
  javascript: batch1JavaScriptCourse,
  typescript: batch2TypeScriptCourse,
  go: batch2GoCourse,
  rust: batch2RustCourse,
  kotlin: batch2KotlinCourse,
  swift: batch2SwiftCourse,
  php: batch2PhpCourse,
  ruby: batch2RubyCourse,
  dart: batch2DartCourse,
  r: batch2RCourse,
  scala: batch2ScalaCourse,
  perl: batch2PerlCourse,
  lua: batch2LuaCourse,
  julia: batch2JuliaCourse,
  matlab: batch2MatlabCourse,
  'objective-c': batch2ObjCCourse,
  assembly: batch2AssemblyCourse,
  html5: batch3Html5Course,
  css3: batch3Css3Course,
  'web-accessibility': batch3AccessibilityCourse,
  'web-apis': batch3WebApisCourse,
  'react-web': batch3ReactCourse,
  nextjs: batch3NextjsCourse,
  vuejs: batch3VueCourse,
  angular: batch3AngularCourse,
  tailwindcss: batch3TailwindCourse,
  bootstrap: batch3BootstrapCourse,
  svelte: batch3SvelteCourse,
  sass: batch3SassCourse,
  nodejs: batch3NodejsCourse,
  expressjs: batch3ExpressCourse,
  flutter: batch4FlutterCourse,
  'react-native': batch4ReactNativeCourse,
  android: batch4AndroidCourse,
  'jetpack-compose': batch4JetpackComposeCourse,
  ios: batch4IosCourse,
  swiftui: batch4SwiftUICourse,
  sql: batch5SqlCourse,
  sqlite: batch5SqliteCourse,
  mysql: batch5MysqlCourse,
  postgresql: batch5PostgresqlCourse,
  oracle: batch5OracleCourse,
  mongodb: batch5MongodbCourse,
  firebase: batch5FirebaseCourse,
  redis: batch5RedisCourse,
  dsa: batch6DsaCourse,
  'data-structures': batch6DataStructuresCourse,
  algorithms: batch6AlgorithmsCourse,
  dbms: batch6DbmsCourse,
  'operating-systems': batch6OsCourse,
  'computer-networks': batch6NetworksCourse,
  oop: batch6OopCourse,
  'software-engineering': batch6SoftwareEngCourse,
  'computer-architecture': batch6ArchCourse,
  'system-design': batch6SystemDesignCourse,
  'problem-solving': batch6ProblemSolvingCourse,
  'competitive-programming': batch6CompetitiveCourse,
  cybersecurity: batch6CybersecurityCourse,
  'computer-fundamentals': batch6ComputerFundamentalsCourse,
  git: batch7GitCourse,
  linux: batch7LinuxCourse,
  bash: batch7BashCourse,
  docker: batch7DockerCourse
};

export const ALL_BUILTIN_TRACKS: Track[] = applyTrackBundles(baseBuiltTracks, ALL_68_TRACK_BUNDLES).map((track) => {
  const replacement = BATCH_COURSE_REPLACEMENTS[track.id];
  if (!replacement) return track;
  return {
    ...track,
    version: '3.0.0',
    modules: replacement.modules,
    projects: replacement.projects ?? track.projects
  };
});

export const ALL_TRACKS: Track[] = ALL_BUILTIN_TRACKS;

export const CATEGORY_LABELS: { id: 'all' | TrackCategory; label: string }[] = [
  { id: 'all', label: 'All Tracks' },
  { id: 'dsa', label: 'DSA' },
  { id: 'popular', label: 'Core Languages' },
  { id: 'systems', label: 'Systems' },
  { id: 'web', label: 'Web & Frameworks' },
  { id: 'mobile', label: 'Mobile (Flutter & RN)' },
  { id: 'data', label: 'Databases & Data' },
  { id: 'cs', label: 'CS Subjects' },
  { id: 'devops', label: 'DevOps & Linux' }
];

export function getTrackById(trackId: string, tracks: Track[] = ALL_TRACKS): Track | undefined {
  return tracks.find((t) => t.id === trackId);
}

export function getAllLessonsInTrack(track: Track): ConceptLesson[] {
  return track.modules.flatMap((m) => m.lessons);
}

export function getLessonInTrack(
  trackId: string,
  lessonId: string,
  tracks: Track[] = ALL_TRACKS
): ConceptLesson | undefined {
  const track = getTrackById(trackId, tracks);
  if (!track) return undefined;
  return getAllLessonsInTrack(track).find((l) => l.id === lessonId);
}
