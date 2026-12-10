import { UNIVERSITY_ACADEMIC_PATHWAYS } from '../data/university';
import type { UniversityAcademicPathway } from '../data/university';

export type UniversityPathwayId = UniversityAcademicPathway['id'];
export type UniversityPathwayStatus = 'locked' | 'available' | 'completed';

export interface UniversityPathwayProgressItem {
  pathway: UniversityAcademicPathway;
  status: UniversityPathwayStatus;
  prerequisitesRemaining: UniversityPathwayId[];
}

export interface UniversityPathwayProgress {
  completedIds: UniversityPathwayId[];
  total: number;
  completedCount: number;
  percent: number;
  nextAvailableId: UniversityPathwayId | null;
  items: UniversityPathwayProgressItem[];
}

export interface UniversityProgressStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export const UNIVERSITY_PATHWAY_PROGRESS_KEY = 'insco_university_pathway_progress_v1';
const validIds = new Set<string>(UNIVERSITY_ACADEMIC_PATHWAYS.map(pathway => pathway.id));

/** Keep only known completions whose prerequisite chain is also complete. */
export function normalizeUniversityPathwayProgress(value: unknown): UniversityPathwayId[] {
  const candidate = Array.isArray(value)
    ? value
    : value && typeof value === 'object' && 'completedIds' in value
      ? (value as { completedIds?: unknown }).completedIds
      : [];
  if (!Array.isArray(candidate)) return [];

  const requested = new Set(candidate.filter((id): id is UniversityPathwayId =>
    typeof id === 'string' && validIds.has(id)
  ));
  const accepted = new Set<UniversityPathwayId>();
  for (const pathway of UNIVERSITY_ACADEMIC_PATHWAYS) {
    if (requested.has(pathway.id) && pathway.prerequisiteIds.every(id => accepted.has(id))) {
      accepted.add(pathway.id);
    }
  }
  return UNIVERSITY_ACADEMIC_PATHWAYS
    .filter(pathway => accepted.has(pathway.id))
    .map(pathway => pathway.id);
}

/** Marking is a learner self-report; it does not verify evidence or award a credential. */
export function updateUniversityPathwayCompletion(
  pathwayId: string,
  completed: boolean,
  current: unknown,
): UniversityPathwayId[] {
  const normalized = normalizeUniversityPathwayProgress(current);
  const pathway = UNIVERSITY_ACADEMIC_PATHWAYS.find(item => item.id === pathwayId);
  if (!pathway) return normalized;

  const currentSet = new Set(normalized);
  if (completed) {
    if (!pathway.prerequisiteIds.every(id => currentSet.has(id))) return normalized;
    currentSet.add(pathway.id);
  } else {
    const removed = new Set<UniversityPathwayId>([pathway.id]);
    let changed = true;
    while (changed) {
      changed = false;
      for (const candidate of UNIVERSITY_ACADEMIC_PATHWAYS) {
        if (!removed.has(candidate.id) && candidate.prerequisiteIds.some(id => removed.has(id))) {
          removed.add(candidate.id);
          changed = true;
        }
      }
    }
    for (const id of removed) currentSet.delete(id);
  }

  return normalizeUniversityPathwayProgress([...currentSet]);
}

export function getUniversityPathwayProgress(value: unknown): UniversityPathwayProgress {
  const completedIds = normalizeUniversityPathwayProgress(value);
  const completed = new Set(completedIds);
  const items = UNIVERSITY_ACADEMIC_PATHWAYS.map(pathway => {
    const prerequisitesRemaining = pathway.prerequisiteIds.filter(id => !completed.has(id));
    const status: UniversityPathwayStatus = completed.has(pathway.id)
      ? 'completed'
      : prerequisitesRemaining.length > 0
        ? 'locked'
        : 'available';
    return { pathway, status, prerequisitesRemaining };
  });
  return {
    completedIds,
    total: UNIVERSITY_ACADEMIC_PATHWAYS.length,
    completedCount: completedIds.length,
    percent: UNIVERSITY_ACADEMIC_PATHWAYS.length === 0
      ? 0
      : Math.round((completedIds.length / UNIVERSITY_ACADEMIC_PATHWAYS.length) * 100),
    nextAvailableId: items.find(item => item.status === 'available')?.pathway.id ?? null,
    items,
  };
}

function browserStorage(): UniversityProgressStorage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function readUniversityPathwayProgress(
  storage: UniversityProgressStorage | null = browserStorage(),
): UniversityPathwayId[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(UNIVERSITY_PATHWAY_PROGRESS_KEY);
    if (!raw) return [];
    return normalizeUniversityPathwayProgress(JSON.parse(raw));
  } catch {
    return [];
  }
}

/** Returns false when browser storage is unavailable; in-memory progress may still continue. */
export function writeUniversityPathwayProgress(
  value: unknown,
  storage: UniversityProgressStorage | null = browserStorage(),
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(UNIVERSITY_PATHWAY_PROGRESS_KEY, JSON.stringify({
      version: 1,
      completedIds: normalizeUniversityPathwayProgress(value),
    }));
    return true;
  } catch {
    return false;
  }
}
