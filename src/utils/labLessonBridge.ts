/**
 * Lightweight event + sessionStorage bridge connecting:
 *  - Topic-focused lesson micro-simulators -> exact full simulator tab / workbench mode
 *  - Full simulator pages (#academy/practice/*) -> exact companion textbook book/page
 */

export const LAB_LESSON_BRIDGE_EVENT = 'insco:lab-lesson-bridge';

const PENDING_WORKBENCH_MODE_KEY = 'insco_pending_workbench_mode_v1';
const PENDING_TEXTBOOK_TARGET_KEY = 'insco_pending_textbook_target_v1';
const PENDING_COURSE_TARGET_KEY = 'insco_pending_course_target_v1';

export interface PendingTextbookTarget {
  bookId: string;
  pageNumber: number;
}

function emitBridgeEvent(detail: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  try {
    const EventCtor = window.CustomEvent || CustomEvent;
    window.dispatchEvent(new EventCtor(LAB_LESSON_BRIDGE_EVENT, { detail }));
  } catch {
    try {
      const ev = new window.Event(LAB_LESSON_BRIDGE_EVENT);
      (ev as unknown as { detail?: unknown }).detail = detail;
      window.dispatchEvent(ev);
    } catch {
      // Ignore synthetic event dispatch errors in restricted environments
    }
  }
}

export function setPendingWorkbenchMode(mode: string): void {
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(PENDING_WORKBENCH_MODE_KEY, mode);
    }
  } catch {
    // Ignore storage quota / restricted iframe errors
  }
  emitBridgeEvent({ type: 'workbenchMode', mode });
}

export function consumePendingWorkbenchMode(): string | null {
  try {
    if (typeof sessionStorage === 'undefined') return null;
    const mode = sessionStorage.getItem(PENDING_WORKBENCH_MODE_KEY);
    if (mode) {
      sessionStorage.removeItem(PENDING_WORKBENCH_MODE_KEY);
      return mode;
    }
  } catch {
    // Ignore
  }
  return null;
}

export function setPendingTextbookTarget(bookId: string, pageNumber = 1): void {
  const payload: PendingTextbookTarget = { bookId, pageNumber };
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(PENDING_TEXTBOOK_TARGET_KEY, JSON.stringify(payload));
    }
  } catch {
    // Ignore
  }
  emitBridgeEvent({ type: 'textbookTarget', ...payload });
}

export function consumePendingTextbookTarget(): PendingTextbookTarget | null {
  try {
    if (typeof sessionStorage === 'undefined') return null;
    const raw = sessionStorage.getItem(PENDING_TEXTBOOK_TARGET_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(PENDING_TEXTBOOK_TARGET_KEY);
    const parsed = JSON.parse(raw) as Partial<PendingTextbookTarget>;
    if (typeof parsed.bookId === 'string' && parsed.bookId.length > 0) {
      return {
        bookId: parsed.bookId,
        pageNumber: typeof parsed.pageNumber === 'number' && parsed.pageNumber >= 1 ? parsed.pageNumber : 1,
      };
    }
  } catch {
    // Ignore
  }
  return null;
}

export function setPendingCourseTarget(courseId: string): void {
  const normalized = courseId.trim().slice(0, 180);
  if (!normalized) return;
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(PENDING_COURSE_TARGET_KEY, normalized);
    }
  } catch {
    // Ignore storage quota / restricted iframe errors
  }
  emitBridgeEvent({ type: 'courseTarget', courseId: normalized });
}

export function consumePendingCourseTarget(): string | null {
  try {
    if (typeof sessionStorage === 'undefined') return null;
    const courseId = sessionStorage.getItem(PENDING_COURSE_TARGET_KEY);
    if (courseId) {
      sessionStorage.removeItem(PENDING_COURSE_TARGET_KEY);
      return courseId;
    }
  } catch {
    // Ignore
  }
  return null;
}

export function navigateToCompanionCourse(
  courseId: string,
  onNavigate?: (courseId: string) => void
): void {
  setPendingCourseTarget(courseId);
  if (onNavigate) {
    onNavigate(courseId);
    return;
  }
  if (typeof window !== 'undefined') {
    window.location.hash = '#academy/learn/courses';
  }
}

export function navigateToFullSimulator(
  practiceHash: string,
  workbenchMode?: string,
  onNavigate?: (hash: string) => void
): void {
  if (workbenchMode) {
    setPendingWorkbenchMode(workbenchMode);
  }
  const normalizedHash = practiceHash.startsWith('#') ? practiceHash : `#${practiceHash}`;
  if (onNavigate) {
    onNavigate(normalizedHash);
    return;
  }
  if (typeof window !== 'undefined') {
    window.location.hash = normalizedHash;
  }
}

export function navigateToCompanionTextbook(
  bookId: string,
  pageNumber = 1,
  onNavigate?: (bookId: string, pageNumber: number) => void
): void {
  setPendingTextbookTarget(bookId, pageNumber);
  if (onNavigate) {
    onNavigate(bookId, pageNumber);
    return;
  }
  if (typeof window !== 'undefined') {
    window.location.hash = '#academy/learn/encyclopedia';
  }
}
