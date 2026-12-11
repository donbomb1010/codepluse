import type { ConceptLesson, CurriculumModule, Track } from '../types/curriculum';

const ADMIN_STORAGE_KEY = 'codepulse_admin_curriculum_v1';

export interface AdminCurriculumState {
  customTracks: Track[];
  trackOverrides: Record<string, Partial<Track>>;
  addedModules: Record<string, CurriculumModule[]>;
  addedLessons: Record<string, ConceptLesson[]>;
  lessonOverrides: Record<string, Partial<ConceptLesson>>;
  moduleOrder: Record<string, string[]>;
}

const DEFAULT_ADMIN_STATE: AdminCurriculumState = {
  customTracks: [],
  trackOverrides: {},
  addedModules: {},
  addedLessons: {},
  lessonOverrides: {},
  moduleOrder: {}
};

export function loadAdminState(): AdminCurriculumState {
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_ADMIN_STATE, ...JSON.parse(raw) };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_ADMIN_STATE;
}

export function saveAdminState(state: AdminCurriculumState): void {
  try {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function clearAdminState(): void {
  try {
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function mergeCurriculum(
  builtinTracks: Track[],
  admin: AdminCurriculumState,
  includeUnpublished = false
): Track[] {
  const combined = [...builtinTracks, ...admin.customTracks].map((track) => {
    const override = admin.trackOverrides[track.id] || {};
    const extraModules = admin.addedModules[track.id] || [];
    let modules = [...track.modules, ...extraModules].map((mod) => {
      const extraLessons = admin.addedLessons[mod.id] || [];
      const lessons = [...mod.lessons, ...extraLessons]
        .map((lesson) => ({
          ...lesson,
          ...(admin.lessonOverrides[lesson.id] || {})
        }))
        .filter((lesson) => includeUnpublished || lesson.published !== false);

      return {
        ...mod,
        lessons
      };
    });

    const desiredOrder = admin.moduleOrder[track.id];
    if (desiredOrder && desiredOrder.length > 0) {
      const byId = new Map(modules.map((m) => [m.id, m]));
      const ordered = desiredOrder.map((id) => byId.get(id)).filter(Boolean) as CurriculumModule[];
      const remaining = modules.filter((m) => !desiredOrder.includes(m.id));
      modules = [...ordered, ...remaining];
    }

    return {
      ...track,
      ...override,
      modules: modules.filter((m) => includeUnpublished || m.lessons.length > 0)
    };
  });

  return combined.filter((t) => includeUnpublished || t.published !== false);
}

export interface TrackAuditRow {
  trackId: string;
  name: string;
  category: string;
  moduleCount: number;
  topicCount: number;
  publishedCount: number;
  withRichIntro: number;
  withExamples: number;
  withPrograms: number;
  withExercises: number;
  withAssessments: number;
  projectCount: number;
  mcqCount: number;
  status: 'Complete' | 'Partial' | 'Empty';
}

export interface CoverageSummary {
  totalTracks: number;
  totalModules: number;
  totalTopics: number;
  totalExamples: number;
  totalPracticePrograms: number;
  totalExercises: number;
  totalMcqs: number;
  totalProjects: number;
  completeTracks: number;
  partialTracks: number;
}

export function auditCurriculum(tracks: Track[]): TrackAuditRow[] {
  return tracks.map((track) => {
    const lessons = track.modules.flatMap((m) => m.lessons);
    const topicCount = lessons.length;
    const publishedCount = lessons.filter((l) => l.published !== false).length;
    const withRichIntro = lessons.filter((l) => Boolean(l.intro && l.explanation)).length;
    const withExamples = lessons.filter((l) => (l.examples?.length || 0) >= 1).length;
    const withPrograms = lessons.filter((l) => (l.practicePrograms?.length || 0) >= 1).length;
    const withExercises = lessons.filter((l) => (l.exercises?.length || 0) >= 1).length;
    const withAssessments = lessons.filter((l) => (l.assessments?.mcqs?.length || 0) >= 1).length;
    const mcqCount =
      lessons.reduce((sum, l) => sum + (l.assessments?.mcqs?.length || 0), 0) +
      track.modules.reduce((sum, m) => sum + (m.chapterTest?.length || 0), 0) +
      (track.finalAssessment?.length || 0);
    const projectCount = track.projects?.length || 0;

    const status: TrackAuditRow['status'] =
      topicCount === 0
        ? 'Empty'
        : withRichIntro === topicCount &&
          withExamples === topicCount &&
          withExercises === topicCount &&
          withAssessments === topicCount
        ? 'Complete'
        : 'Partial';

    return {
      trackId: track.id,
      name: track.name,
      category: track.category,
      moduleCount: track.modules.length,
      topicCount,
      publishedCount,
      withRichIntro,
      withExamples,
      withPrograms,
      withExercises,
      withAssessments,
      projectCount,
      mcqCount,
      status
    };
  });
}

export function computeCoverageSummary(tracks: Track[]): CoverageSummary {
  const rows = auditCurriculum(tracks);
  return {
    totalTracks: tracks.length,
    totalModules: rows.reduce((s, r) => s + r.moduleCount, 0),
    totalTopics: rows.reduce((s, r) => s + r.topicCount, 0),
    totalExamples: tracks.reduce(
      (s, t) => s + t.modules.flatMap((m) => m.lessons).reduce((ls, l) => ls + Math.max(1, l.examples?.length || 0), 0),
      0
    ),
    totalPracticePrograms: tracks.reduce(
      (s, t) => s + t.modules.flatMap((m) => m.lessons).reduce((ls, l) => ls + (l.practicePrograms?.length || 0), 0),
      0
    ),
    totalExercises: tracks.reduce(
      (s, t) => s + t.modules.flatMap((m) => m.lessons).reduce((ls, l) => ls + (l.exercises?.length || 0), 0),
      0
    ),
    totalMcqs: rows.reduce((s, r) => s + r.mcqCount, 0),
    totalProjects: rows.reduce((s, r) => s + r.projectCount, 0),
    completeTracks: rows.filter((r) => r.status === 'Complete').length,
    partialTracks: rows.filter((r) => r.status === 'Partial').length
  };
}

export interface BulkValidationResult {
  valid: boolean;
  errors: string[];
  tracks: Track[];
}

export function validateBulkCurriculumJson(rawJson: string): BulkValidationResult {
  const errors: string[] = [];
  let parsed: unknown;

  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    return {
      valid: false,
      errors: [`Invalid JSON syntax: ${err instanceof Error ? err.message : String(err)}`],
      tracks: []
    };
  }

  const list = Array.isArray(parsed) ? parsed : [parsed];
  const seenTrackIds = new Set<string>();
  const seenLessonIds = new Set<string>();

  for (let tIdx = 0; tIdx < list.length; tIdx++) {
    const t = list[tIdx] as Partial<Track>;
    if (!t || typeof t !== 'object') {
      errors.push(`Track[${tIdx}] must be an object.`);
      continue;
    }
    if (!t.id || !t.name) {
      errors.push(`Track[${tIdx}] missing required 'id' or 'name'.`);
    } else if (seenTrackIds.has(t.id)) {
      errors.push(`Duplicate track id: '${t.id}'.`);
    } else {
      seenTrackIds.add(t.id);
    }

    if (!Array.isArray(t.modules) || t.modules.length === 0) {
      errors.push(`Track '${t.id || tIdx}' must contain at least one module.`);
      continue;
    }

    for (const mod of t.modules) {
      if (!mod.id || !mod.title) {
        errors.push(`Module in track '${t.id}' missing 'id' or 'title'.`);
      }
      if (!Array.isArray(mod.lessons) || mod.lessons.length === 0) {
        errors.push(`Module '${mod.id || 'unknown'}' has no lessons.`);
        continue;
      }
      for (const lesson of mod.lessons) {
        if (!lesson.id || !lesson.title || !lesson.code) {
          errors.push(`Lesson '${lesson.id || 'unknown'}' must include id, title, and code.`);
        }
        if (seenLessonIds.has(lesson.id)) {
          errors.push(`Duplicate lesson id: '${lesson.id}'.`);
        }
        seenLessonIds.add(lesson.id);

        if (lesson.assessments?.mcqs) {
          for (const q of lesson.assessments.mcqs) {
            if (!Array.isArray(q.options) || q.correctIndex < 0 || q.correctIndex >= q.options.length) {
              errors.push(`MCQ '${q.id}' in '${lesson.id}' has an invalid correctIndex.`);
            }
          }
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    tracks: errors.length === 0 ? (list as Track[]) : []
  };
}
