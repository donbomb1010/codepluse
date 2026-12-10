import { cAndCppTracks } from './curriculum/cAndCpp';
import { javaAndPythonTracks } from './curriculum/javaAndPython';
import { jsAndTsTracks } from './curriculum/jsAndTs';
import { dartAndFlutterTracks } from './curriculum/dartAndFlutter';
import { moreLanguageTracks } from './curriculum/moreLanguages';
import { webFrameworkTracks } from './curriculum/webFrameworks';
import { mobileAndDatabaseTracks } from './curriculum/mobileAndDatabases';
import { csSubjectTracks } from './curriculum/csSubjects';
import type { ConceptLesson, Track, TrackCategory } from '../types/curriculum';

export const ALL_BUILTIN_TRACKS: Track[] = [
  csSubjectTracks[0], // DSA spotlight first
  ...dartAndFlutterTracks,
  ...javaAndPythonTracks,
  ...jsAndTsTracks,
  ...cAndCppTracks,
  ...moreLanguageTracks,
  ...webFrameworkTracks,
  ...mobileAndDatabaseTracks,
  ...csSubjectTracks.slice(1)
];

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
