import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileJson,
  FolderPlus,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  Users
} from 'lucide-react';
import { getAllLocalLeaderboardProfiles } from '../services/cloudSyncService';
import {
  auditCurriculum,
  computeCoverageSummary,
  validateBulkCurriculumJson,
  type AdminCurriculumState
} from '../services/curriculumStore';
import type {
  ConceptLesson,
  CurriculumModule,
  DifficultyLevel,
  Track,
  TrackCategory
} from '../types/curriculum';
import { LanguageLogo } from './LanguageLogo';

interface AdminPanelProps {
  allTracksIncludingDrafts: Track[];
  onUpdateAdminState: (updater: (prev: AdminCurriculumState) => AdminCurriculumState) => void;
  onResetAdmin: () => void;
  onBack: () => void;
  onPreviewLesson: (trackId: string, lessonId: string) => void;
}

type AdminTab = 'audit' | 'manage' | 'import' | 'users';

export const AdminPanel: React.FC<AdminPanelProps> = ({
  allTracksIncludingDrafts,
  onUpdateAdminState,
  onResetAdmin,
  onBack,
  onPreviewLesson
}) => {
  const [tab, setTab] = useState<AdminTab>('audit');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [auditPage, setAuditPage] = useState(1);
  const PAGE_SIZE = 15;
  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    allTracksIncludingDrafts[0]?.id || 'python'
  );
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // New Track Form
  const [newTrackName, setNewTrackName] = useState('');
  const [newTrackId, setNewTrackId] = useState('');
  const [newTrackCat, setNewTrackCat] = useState<TrackCategory>('popular');
  const [newTrackTagline, setNewTrackTagline] = useState('');

  // New Module Form
  const [newModuleTitle, setNewModuleTitle] = useState('');
  const [newModuleDesc, setNewModuleDesc] = useState('');

  // New / Edit Lesson Form
  const [lessonModuleId, setLessonModuleId] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonChapter, setLessonChapter] = useState('');
  const [lessonSubtopics, setLessonSubtopics] = useState('');
  const [lessonSummary, setLessonSummary] = useState('');
  const [lessonDifficulty, setLessonDifficulty] = useState<DifficultyLevel>('Beginner');
  const [lessonLangLabel, setLessonLangLabel] = useState('JavaScript');
  const [lessonCode, setLessonCode] = useState('');
  const [lessonExpected, setLessonExpected] = useState('');
  const [lessonExplanation, setLessonExplanation] = useState('');
  const [lessonMcqQuestion, setLessonMcqQuestion] = useState('');
  const [lessonMcqOptions, setLessonMcqOptions] = useState('Option A | Option B | Option C | Option D');
  const [lessonMcqCorrect, setLessonMcqCorrect] = useState(0);

  // Bulk Import JSON
  const [bulkJson, setBulkJson] = useState('');
  const [bulkErrors, setBulkErrors] = useState<string[]>([]);

  const auditRows = useMemo(
    () => auditCurriculum(allTracksIncludingDrafts),
    [allTracksIncludingDrafts]
  );

  const coverageSummary = useMemo(
    () => computeCoverageSummary(allTracksIncludingDrafts),
    [allTracksIncludingDrafts]
  );

  const totalAuditPages = Math.max(1, Math.ceil(auditRows.length / PAGE_SIZE));
  const pagedAuditRows = useMemo(
    () => auditRows.slice((auditPage - 1) * PAGE_SIZE, auditPage * PAGE_SIZE),
    [auditRows, auditPage]
  );

  const selectedTrack = useMemo(
    () =>
      allTracksIncludingDrafts.find((t) => t.id === selectedTrackId) ||
      allTracksIncludingDrafts[0],
    [allTracksIncludingDrafts, selectedTrackId]
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const handleAddTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = (newTrackId || newTrackName)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/(^-|-$)/g, '');
    if (!cleanId || !newTrackName.trim()) return;

    const created: Track = {
      id: cleanId,
      name: newTrackName.trim(),
      shortName: newTrackName.trim(),
      tagline: newTrackTagline.trim() || `Comprehensive ${newTrackName.trim()} course.`,
      category: newTrackCat,
      badge: 'Custom Course',
      description: newTrackTagline.trim() || `Custom syllabus for ${newTrackName.trim()}.`,
      highlights: ['Custom Track', 'Structured Modules'],
      published: true,
      modules: [
        {
          id: `${cleanId}-m1`,
          title: 'Module 1: Fundamentals',
          description: `Core concepts for ${newTrackName.trim()}`,
          lessons: [
            {
              id: `${cleanId}-hello`,
              stepNumber: 1,
              title: `${newTrackName.trim()} Introduction`,
              shortSummary: `First program and syntax in ${newTrackName.trim()}.`,
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              published: true,
              detailedExplanation: [`Introduction to ${newTrackName.trim()}.`],
              keyTakeaways: ['Verify syntax and output.'],
              realWorldUse: 'Foundational syntax.',
              languageLabel: newTrackName.trim(),
              runnerKind: 'simulated',
              code: `// ${newTrackName.trim()} starter`,
              expectedOutput: `Ready`
            }
          ]
        }
      ]
    };

    onUpdateAdminState((prev) => ({
      ...prev,
      customTracks: [...prev.customTracks, created]
    }));
    setSelectedTrackId(cleanId);
    setNewTrackName('');
    setNewTrackId('');
    setNewTrackTagline('');
    showToast(`Added language/course "${created.name}".`);
  };

  const handleAddModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrack || !newModuleTitle.trim()) return;
    const modId = `${selectedTrack.id}-mod-${Date.now()}`;
    const newMod: CurriculumModule = {
      id: modId,
      title: newModuleTitle.trim(),
      description: newModuleDesc.trim() || 'Module description',
      lessons: []
    };
    onUpdateAdminState((prev) => ({
      ...prev,
      addedModules: {
        ...prev.addedModules,
        [selectedTrack.id]: [...(prev.addedModules[selectedTrack.id] || []), newMod]
      }
    }));
    setNewModuleTitle('');
    setNewModuleDesc('');
    setLessonModuleId(modId);
    showToast(`Added module "${newMod.title}".`);
  };

  const handleMoveModule = (modId: string, dir: -1 | 1) => {
    if (!selectedTrack) return;
    const ids = selectedTrack.modules.map((m) => m.id);
    const idx = ids.indexOf(modId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= ids.length) return;
    const nextIds = [...ids];
    [nextIds[idx], nextIds[target]] = [nextIds[target], nextIds[idx]];
    onUpdateAdminState((prev) => ({
      ...prev,
      moduleOrder: {
        ...prev.moduleOrder,
        [selectedTrack.id]: nextIds
      }
    }));
  };

  const loadLessonIntoEditor = (modId: string, lesson: ConceptLesson) => {
    setEditingLessonId(lesson.id);
    setLessonModuleId(modId);
    setLessonTitle(lesson.title);
    setLessonChapter(lesson.chapterTitle || '');
    setLessonSubtopics((lesson.subtopics || []).join(', '));
    setLessonSummary(lesson.shortSummary);
    setLessonDifficulty(lesson.difficulty);
    setLessonLangLabel(lesson.languageLabel);
    setLessonCode(lesson.code);
    setLessonExpected(lesson.expectedOutput);
    setLessonExplanation(lesson.detailedExplanation.join('\n\n'));
    const firstMcq = lesson.assessments?.mcqs?.[0];
    if (firstMcq) {
      setLessonMcqQuestion(firstMcq.question);
      setLessonMcqOptions(firstMcq.options.join(' | '));
      setLessonMcqCorrect(firstMcq.correctIndex);
    } else {
      setLessonMcqQuestion('');
      setLessonMcqOptions('Option A | Option B | Option C | Option D');
      setLessonMcqCorrect(0);
    }
  };

  const handleSaveLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrack || !lessonTitle.trim() || !lessonCode.trim()) return;
    const targetModId = lessonModuleId || selectedTrack.modules[0]?.id;
    if (!targetModId) return;

    const existingSteps = selectedTrack.modules.flatMap((m) => m.lessons).length;
    const mcqs =
      lessonMcqQuestion.trim().length > 0
        ? [
            {
              id: `${editingLessonId || 'new'}-mcq-1`,
              question: lessonMcqQuestion.trim(),
              options: lessonMcqOptions.split('|').map((s) => s.trim()).filter(Boolean),
              correctIndex: lessonMcqCorrect,
              explanation: `Verified answer for ${lessonTitle.trim()}.`
            }
          ]
        : undefined;

    const patch: Partial<ConceptLesson> = {
      title: lessonTitle.trim(),
      chapterTitle: lessonChapter.trim() || undefined,
      subtopics: lessonSubtopics
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      shortSummary: lessonSummary.trim() || lessonTitle.trim(),
      difficulty: lessonDifficulty,
      languageLabel: lessonLangLabel.trim() || 'JavaScript',
      code: lessonCode,
      expectedOutput: lessonExpected,
      detailedExplanation: lessonExplanation
        .split('\n\n')
        .map((s) => s.trim())
        .filter(Boolean),
      updatedAt: new Date().toISOString(),
      ...(mcqs
        ? {
            assessments: {
              mcqs,
              outputPredictions: [],
              findErrors: [],
              shortAnswers: [],
              interviewQuestions: []
            }
          }
        : {})
    };

    if (editingLessonId) {
      onUpdateAdminState((prev) => ({
        ...prev,
        lessonOverrides: {
          ...prev.lessonOverrides,
          [editingLessonId]: {
            ...(prev.lessonOverrides[editingLessonId] || {}),
            ...patch
          }
        }
      }));
      showToast(`Updated lesson "${lessonTitle.trim()}".`);
    } else {
      const newLesson: ConceptLesson = {
        id: `${selectedTrack.id}-custom-${Date.now()}`,
        stepNumber: existingSteps + 1,
        title: patch.title!,
        chapterTitle: patch.chapterTitle,
        subtopics: patch.subtopics,
        shortSummary: patch.shortSummary!,
        difficulty: lessonDifficulty,
        estimatedMinutes: 5,
        published: true,
        detailedExplanation: patch.detailedExplanation?.length
          ? patch.detailedExplanation
          : [patch.shortSummary!],
        keyTakeaways: ['Practice and verify output in workspace.'],
        realWorldUse: 'Production engineering.',
        languageLabel: patch.languageLabel!,
        runnerKind:
          patch.languageLabel?.toLowerCase() === 'javascript'
            ? 'js'
            : patch.languageLabel?.toLowerCase() === 'sql'
            ? 'sql'
            : 'simulated',
        code: lessonCode,
        expectedOutput: lessonExpected || 'Success',
        assessments: patch.assessments
      };

      onUpdateAdminState((prev) => ({
        ...prev,
        addedLessons: {
          ...prev.addedLessons,
          [targetModId]: [...(prev.addedLessons[targetModId] || []), newLesson]
        }
      }));
      showToast(`Created lesson "${newLesson.title}".`);
    }

    setEditingLessonId(null);
    setLessonTitle('');
    setLessonCode('');
    setLessonExpected('');
    setLessonExplanation('');
  };

  const handleTogglePublishLesson = (lesson: ConceptLesson) => {
    const nextPublished = lesson.published === false;
    onUpdateAdminState((prev) => ({
      ...prev,
      lessonOverrides: {
        ...prev.lessonOverrides,
        [lesson.id]: {
          ...(prev.lessonOverrides[lesson.id] || {}),
          published: nextPublished
        }
      }
    }));
    showToast(`${lesson.title} ${nextPublished ? 'published' : 'unpublished'}.`);
  };

  const handleBulkImport = () => {
    const result = validateBulkCurriculumJson(bulkJson);
    if (!result.valid) {
      setBulkErrors(result.errors);
      return;
    }
    setBulkErrors([]);
    onUpdateAdminState((prev) => ({
      ...prev,
      customTracks: [
        ...prev.customTracks.filter((ct) => !result.tracks.some((nt) => nt.id === ct.id)),
        ...result.tracks
      ]
    }));
    setBulkJson('');
    showToast(`Imported ${result.tracks.length} validated track(s) cleanly.`);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(allTracksIncludingDrafts, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codepulse-curriculum-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Platform
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              Curriculum Admin &amp; Content Studio
            </h1>
            <p className="text-xs text-slate-500">
              Audit curriculum coverage, manage courses/modules/topics/MCQs, publish/unpublish, and bulk import JSON.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Overrides
          </button>
        </div>
      </div>

      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm reset overrides"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 className="text-base font-extrabold text-slate-900">
              Reset Curriculum Overrides?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              This will permanently remove all custom tracks, added modules, unpublished flags, and
              edited lessons stored in Admin Studio, reverting to the built-in 68-track curriculum.
              Export a JSON backup first if you want to keep your edits.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAdmin();
                  setConfirmResetOpen(false);
                  showToast('Reset admin overrides to built-in curriculum.');
                }}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {toast}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'audit' as const, label: `Coverage Audit (${auditRows.length} Tracks)` },
          { id: 'manage' as const, label: 'Edit Courses, Topics & Quizzes' },
          { id: 'import' as const, label: 'Bulk JSON Import & Validation' },
          { id: 'users' as const, label: 'Learners Overview' }
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === item.id
                ? 'bg-sky-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-sky-50 hover:text-sky-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: COVERAGE AUDIT */}
      {tab === 'audit' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {[
              { label: 'Courses', val: coverageSummary.totalTracks },
              { label: 'Modules', val: coverageSummary.totalModules },
              { label: 'Topics', val: coverageSummary.totalTopics },
              { label: 'Examples', val: coverageSummary.totalExamples },
              { label: 'Programs', val: coverageSummary.totalPracticePrograms },
              { label: 'Exercises', val: coverageSummary.totalExercises },
              { label: 'MCQs', val: coverageSummary.totalMcqs },
              { label: 'Projects', val: coverageSummary.totalProjects }
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                <div className="text-lg font-extrabold text-sky-700">{stat.val}</div>
                <div className="text-[11px] font-semibold text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-4 py-3 font-bold">Language / Subject</th>
                    <th className="px-4 py-3 font-bold">Category</th>
                    <th className="px-4 py-3 font-bold">Modules</th>
                    <th className="px-4 py-3 font-bold">Topics</th>
                    <th className="px-4 py-3 font-bold">Rich Intro</th>
                    <th className="px-4 py-3 font-bold">Programs</th>
                    <th className="px-4 py-3 font-bold">Exercises</th>
                    <th className="px-4 py-3 font-bold">MCQs</th>
                    <th className="px-4 py-3 font-bold">Projects</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedAuditRows.map((row) => (
                    <tr key={row.trackId} className="border-b border-slate-100 hover:bg-sky-50/30">
                      <td className="px-4 py-2.5 font-semibold text-slate-900 flex items-center gap-2">
                        <LanguageLogo trackId={row.trackId} className="h-6 w-6 p-1" />
                        {row.name}
                      </td>
                      <td className="px-4 py-2.5 uppercase text-[10px] font-bold text-slate-500">
                        {row.category}
                      </td>
                      <td className="px-4 py-2.5">{row.moduleCount}</td>
                      <td className="px-4 py-2.5 font-semibold">{row.topicCount}</td>
                      <td className="px-4 py-2.5">{row.withRichIntro}/{row.topicCount}</td>
                      <td className="px-4 py-2.5">{row.withPrograms}/{row.topicCount}</td>
                      <td className="px-4 py-2.5">{row.withExercises}/{row.topicCount}</td>
                      <td className="px-4 py-2.5">{row.mcqCount}</td>
                      <td className="px-4 py-2.5">{row.projectCount}</td>
                      <td className="px-4 py-2.5">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            row.status === 'Complete'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : row.status === 'Partial'
                              ? 'bg-sky-50 text-sky-700 border border-sky-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTrackId(row.trackId);
                            setTab('manage');
                          }}
                          className="text-sky-600 font-semibold hover:underline cursor-pointer"
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
              <span>
                Page {auditPage} of {totalAuditPages} ({auditRows.length} total tracks &bull;{' '}
                {coverageSummary.completeTracks} complete, {coverageSummary.partialTracks} partial)
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  disabled={auditPage <= 1}
                  onClick={() => setAuditPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={auditPage >= totalAuditPages}
                  onClick={() => setAuditPage((p) => Math.min(totalAuditPages, p + 1))}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MANAGE COURSES, MODULES & LESSONS */}
      {tab === 'manage' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Select Track + Add Track/Module */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Select Language / Course to Edit
                </label>
                <select
                  value={selectedTrack?.id || ''}
                  onChange={(e) => {
                    setSelectedTrackId(e.target.value);
                    setEditingLessonId(null);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800"
                >
                  {allTracksIncludingDrafts.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.modules.flatMap((m) => m.lessons).length} topics)
                    </option>
                  ))}
                </select>
              </div>

              {/* Modules & Lessons Reorder + Publish Controls */}
              {selectedTrack && (
                <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                  {selectedTrack.modules.map((mod, mIdx) => (
                    <div key={mod.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs font-bold text-slate-800">{mod.title}</div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={mIdx === 0}
                            onClick={() => handleMoveModule(mod.id, -1)}
                            className="rounded p-1 text-slate-500 hover:bg-white disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={mIdx === selectedTrack.modules.length - 1}
                            onClick={() => handleMoveModule(mod.id, 1)}
                            className="rounded p-1 text-slate-500 hover:bg-white disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-2 space-y-1.5">
                        {mod.lessons.map((lesson) => {
                          const isDraft = lesson.published === false;
                          return (
                            <div
                              key={lesson.id}
                              className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                            >
                              <span className={`truncate font-medium ${isDraft ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                                {lesson.stepNumber}. {lesson.title}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => onPreviewLesson(selectedTrack.id, lesson.id)}
                                  title="Preview lesson"
                                  className="text-sky-600 hover:underline font-semibold cursor-pointer"
                                >
                                  Preview
                                </button>
                                <button
                                  type="button"
                                  onClick={() => loadLessonIntoEditor(mod.id, lesson)}
                                  className="text-slate-600 hover:text-sky-700 font-semibold cursor-pointer"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleTogglePublishLesson(lesson)}
                                  title={isDraft ? 'Publish' : 'Unpublish'}
                                  className="text-slate-500 hover:text-sky-600 cursor-pointer"
                                >
                                  {isDraft ? <EyeOff className="h-3.5 w-3.5 text-rose-500" /> : <Eye className="h-3.5 w-3.5 text-emerald-600" />}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add New Module */}
            <form onSubmit={handleAddModule} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                <FolderPlus className="h-4 w-4 text-sky-600" />
                Add Module to {selectedTrack?.shortName}
              </div>
              <input
                type="text"
                value={newModuleTitle}
                onChange={(e) => setNewModuleTitle(e.target.value)}
                placeholder="Module title (e.g., Module 4: Concurrency)"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={newModuleDesc}
                onChange={(e) => setNewModuleDesc(e.target.value)}
                placeholder="Module description"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Module
              </button>
            </form>

            {/* Add New Language/Course */}
            <form onSubmit={handleAddTrack} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                <Plus className="h-4 w-4 text-sky-600" />
                Add New Language / Course
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={newTrackName}
                  onChange={(e) => setNewTrackName(e.target.value)}
                  placeholder="Name (e.g. Elixir)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <select
                  value={newTrackCat}
                  onChange={(e) => setNewTrackCat(e.target.value as TrackCategory)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="popular">Core Language</option>
                  <option value="web">Web</option>
                  <option value="mobile">Mobile</option>
                  <option value="data">Database</option>
                  <option value="cs">CS Subject</option>
                  <option value="devops">DevOps</option>
                </select>
              </div>
              <input
                type="text"
                value={newTrackTagline}
                onChange={(e) => setNewTrackTagline(e.target.value)}
                placeholder="Short description / tagline"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Create Track
              </button>
            </form>
          </div>

          {/* Right: Topic / Lesson Editor */}
          <form onSubmit={handleSaveLesson} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                {editingLessonId ? 'Edit Topic / Lesson' : 'Add New Topic / Lesson'}
              </h2>
              {editingLessonId && (
                <button
                  type="button"
                  onClick={() => setEditingLessonId(null)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Target Module</label>
                <select
                  value={lessonModuleId || selectedTrack?.modules[0]?.id || ''}
                  onChange={(e) => setLessonModuleId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  {selectedTrack?.modules.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Difficulty</label>
                <select
                  value={lessonDifficulty}
                  onChange={(e) => setLessonDifficulty(e.target.value as DifficultyLevel)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="Beginner">Level 1: Beginner</option>
                  <option value="Elementary">Level 2: Elementary</option>
                  <option value="Intermediate">Level 3: Intermediate</option>
                  <option value="Advanced">Level 4: Advanced</option>
                  <option value="Expert">Level 5: Expert</option>
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={lessonTitle}
                onChange={(e) => setLessonTitle(e.target.value)}
                placeholder="Topic Title (required)"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                required
              />
              <input
                type="text"
                value={lessonChapter}
                onChange={(e) => setLessonChapter(e.target.value)}
                placeholder="Chapter Title (optional)"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={lessonSubtopics}
                onChange={(e) => setLessonSubtopics(e.target.value)}
                placeholder="Subtopics (comma separated)"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={lessonLangLabel}
                onChange={(e) => setLessonLangLabel(e.target.value)}
                placeholder="Language Label (Python, JavaScript, SQL...)"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>

            <input
              type="text"
              value={lessonSummary}
              onChange={(e) => setLessonSummary(e.target.value)}
              placeholder="Simple definition / short summary"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />

            <textarea
              rows={3}
              value={lessonExplanation}
              onChange={(e) => setLessonExplanation(e.target.value)}
              placeholder="Detailed explanation paragraphs (separate paragraphs with blank line)"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Code Example</label>
                <textarea
                  rows={6}
                  value={lessonCode}
                  onChange={(e) => setLessonCode(e.target.value)}
                  placeholder="Executable or reference code..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Expected Output</label>
                <textarea
                  rows={6}
                  value={lessonExpected}
                  onChange={(e) => setLessonExpected(e.target.value)}
                  placeholder="Expected output..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>

            <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3 space-y-2">
              <div className="text-[11px] font-bold text-sky-800">Add / Update MCQ</div>
              <input
                type="text"
                value={lessonMcqQuestion}
                onChange={(e) => setLessonMcqQuestion(e.target.value)}
                placeholder="MCQ Question"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
              />
              <div className="grid gap-2 sm:grid-cols-4">
                <input
                  type="text"
                  value={lessonMcqOptions}
                  onChange={(e) => setLessonMcqOptions(e.target.value)}
                  placeholder="A | B | C | D"
                  className="sm:col-span-3 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
                />
                <input
                  type="number"
                  min={0}
                  max={3}
                  value={lessonMcqCorrect}
                  onChange={(e) => setLessonMcqCorrect(Number(e.target.value))}
                  title="Correct option index (0-3)"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              {editingLessonId ? 'Save Changes' : 'Publish Topic'}
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: BULK JSON IMPORT */}
      {tab === 'import' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <FileJson className="h-5 w-5 text-sky-600" />
            Bulk Import &amp; Validate Curriculum JSON
          </div>
          <p className="text-xs text-slate-600">
            Paste an array of Track JSON objects (matching the Course &rarr; Module &rarr; Lesson schema). The validator checks required IDs, non-empty modules, duplicate IDs, and MCQ answer indices before importing.
          </p>

          <textarea
            rows={12}
            value={bulkJson}
            onChange={(e) => setBulkJson(e.target.value)}
            placeholder='[{"id":"elixir","name":"Elixir","shortName":"Elixir","tagline":"Functional fault-tolerant BEAM language","category":"popular","badge":"Custom","description":"...","highlights":["BEAM","Actors"],"modules":[{"id":"ex-m1","title":"Module 1","description":"Basics","lessons":[{"id":"ex-hello","stepNumber":1,"title":"Hello World","shortSummary":"IO.puts","difficulty":"Beginner","estimatedMinutes":3,"detailedExplanation":["..."],"keyTakeaways":["..."],"realWorldUse":"Distributed services","languageLabel":"Elixir","runnerKind":"simulated","code":"IO.puts(\"Hello\")","expectedOutput":"Hello"}]}]}]'
            className="w-full rounded-xl border border-slate-200 p-3 font-mono text-xs"
          />

          {bulkErrors.length > 0 && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 space-y-1 text-xs text-rose-700">
              <div className="font-bold">Validation Errors:</div>
              {bulkErrors.map((err, i) => (
                <div key={i}>&bull; {err}</div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleBulkImport}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            Validate &amp; Import Curriculum
          </button>
        </div>
      )}

      {/* TAB 4: LEARNERS OVERVIEW */}
      {tab === 'users' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Users className="h-5 w-5 text-sky-600" />
            Registered Local Learner Profiles
          </div>
          <p className="text-xs text-slate-600">
            Displays learner accounts stored on this browser session (connect Supabase for multi-user
            cloud roster management).
          </p>
          {(() => {
            const profiles = getAllLocalLeaderboardProfiles();
            if (profiles.length === 0) {
              return (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
                  No registered learner accounts found in this browser yet.
                </div>
              );
            }
            return (
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                      <th className="px-4 py-2.5 font-bold">Display Name</th>
                      <th className="px-4 py-2.5 font-bold">Handle</th>
                      <th className="px-4 py-2.5 font-bold">XP</th>
                      <th className="px-4 py-2.5 font-bold">Streak</th>
                      <th className="px-4 py-2.5 font-bold">Completed Topics</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {profiles.map((p) => (
                      <tr key={p.username}>
                        <td className="px-4 py-2.5 font-bold text-slate-900">{p.displayName}</td>
                        <td className="px-4 py-2.5 font-mono text-slate-600">@{p.username}</td>
                        <td className="px-4 py-2.5 font-semibold text-sky-700">{p.xp}</td>
                        <td className="px-4 py-2.5">{p.streakDays}d</td>
                        <td className="px-4 py-2.5">{p.completedCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
