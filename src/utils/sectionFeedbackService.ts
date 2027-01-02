import { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  Timestamp,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebaseSync';

export const DEVELOPER_ADMIN_EMAIL = 'persobot2026@gmail.com';

export const EXCLUDED_FEEDBACK_TABS = new Set<string>([
  'settings',
  'about',
  'privacy',
  'contact',
]);

export const INCLUDED_FEEDBACK_SECTIONS = [
  'dashboard',
  'library',
  'study',
  'qalun',
  'masahif',
  'quran-encyclopedia',
  'sciences-tree',
  'scholars',
  'islamic-atlas',
  'family',
  'mutun',
  'tajweed',
  'nahw',
  'sarf',
  'balaghah',
  'arud',
  'knowledge',
  'arbaeen',
  'fiqh',
  'aqidah',
  'seerah',
  'prophets',
  'sects',
  'quran',
  'prayer',
  'adhkar',
  'fasting',
  'finance',
  'shrines',
  'mosques',
  'notes',
  'ai',
] as const;

export type FeedbackSectionId = (typeof INCLUDED_FEEDBACK_SECTIONS)[number];
export type FeedbackCategory = 'opinion' | 'benefit' | 'dua' | 'thanks';

export const FEEDBACK_CATEGORIES: {
  id: FeedbackCategory;
  labelAr: string;
  labelEn: string;
}[] = [
  { id: 'benefit', labelAr: 'استفادة', labelEn: 'Benefit' },
  { id: 'dua', labelAr: 'دعاء', labelEn: 'Dua' },
  { id: 'thanks', labelAr: 'شكر', labelEn: 'Thanks' },
  { id: 'opinion', labelAr: 'رأي', labelEn: 'Opinion' },
];

export const SECTION_FEEDBACK_MAX_AUTHOR = 60;
export const SECTION_FEEDBACK_MIN_MESSAGE = 3;
export const SECTION_FEEDBACK_MAX_MESSAGE = 800;

export interface SectionComment {
  id: string;
  sectionId: FeedbackSectionId;
  category: FeedbackCategory;
  authorName: string;
  message: string;
  createdAtMs: number;
}

export function isSectionFeedbackEnabled(tabId: string): tabId is FeedbackSectionId {
  if (EXCLUDED_FEEDBACK_TABS.has(tabId)) return false;
  return (INCLUDED_FEEDBACK_SECTIONS as readonly string[]).includes(tabId);
}

export function isDeveloperModeratorUser(user: User | null): boolean {
  if (!user || !user.emailVerified || !user.email) return false;
  return user.email.trim().toLowerCase() === DEVELOPER_ADMIN_EMAIL;
}

export function isValidFeedbackCategory(value: string): value is FeedbackCategory {
  return value === 'opinion' || value === 'benefit' || value === 'dua' || value === 'thanks';
}

export interface ValidatedFeedbackPayload {
  sectionId: FeedbackSectionId;
  category: FeedbackCategory;
  authorName: string;
  message: string;
}

export function validateFeedbackInput(input: {
  sectionId: string;
  category: string;
  authorName?: string;
  message: string;
}): { ok: true; data: ValidatedFeedbackPayload } | { ok: false; reason: 'invalid_section' | 'invalid_category' | 'too_short' | 'too_long' } {
  if (!isSectionFeedbackEnabled(input.sectionId)) {
    return { ok: false, reason: 'invalid_section' };
  }
  if (!isValidFeedbackCategory(input.category)) {
    return { ok: false, reason: 'invalid_category' };
  }

  const cleanAuthor = (input.authorName ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, SECTION_FEEDBACK_MAX_AUTHOR);

  const cleanMessage = (input.message ?? '').trim();
  if (cleanMessage.length < SECTION_FEEDBACK_MIN_MESSAGE) {
    return { ok: false, reason: 'too_short' };
  }
  if (cleanMessage.length > SECTION_FEEDBACK_MAX_MESSAGE) {
    return { ok: false, reason: 'too_long' };
  }

  return {
    ok: true,
    data: {
      sectionId: input.sectionId,
      category: input.category,
      authorName: cleanAuthor,
      message: cleanMessage,
    },
  };
}

function extractCreatedAtMs(rawCreatedAt: unknown): number {
  if (rawCreatedAt instanceof Timestamp) {
    return rawCreatedAt.toMillis();
  }
  if (
    rawCreatedAt &&
    typeof rawCreatedAt === 'object' &&
    'toMillis' in rawCreatedAt &&
    typeof (rawCreatedAt as { toMillis: () => number }).toMillis === 'function'
  ) {
    return (rawCreatedAt as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

export function subscribeSectionComments(
  sectionId: FeedbackSectionId,
  onComments: (comments: SectionComment[]) => void,
  onError?: (err: Error) => void
): () => void {
  const path = `section_feedback/${sectionId}/comments`;
  const commentsRef = collection(db, 'section_feedback', sectionId, 'comments');
  const q = query(commentsRef, where('sectionId', '==', sectionId), limit(100));

  return onSnapshot(
    q,
    (snapshot) => {
      const parsed: SectionComment[] = [];
      snapshot.forEach((snapDoc) => {
        const data = snapDoc.data({ serverTimestamps: 'estimate' });
        const cat = isValidFeedbackCategory(String(data.category))
          ? (data.category as FeedbackCategory)
          : 'opinion';
        parsed.push({
          id: snapDoc.id,
          sectionId,
          category: cat,
          authorName: typeof data.authorName === 'string' ? data.authorName : '',
          message: typeof data.message === 'string' ? data.message : '',
          createdAtMs: extractCreatedAtMs(data.createdAt),
        });
      });

      parsed.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onComments(parsed);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function submitSectionComment(input: {
  sectionId: FeedbackSectionId;
  category: FeedbackCategory;
  authorName?: string;
  message: string;
}): Promise<string> {
  const checked = validateFeedbackInput(input);
  if (!checked.ok) {
    throw new Error(`INVALID_FEEDBACK_${checked.reason.toUpperCase()}`);
  }

  const path = `section_feedback/${checked.data.sectionId}/comments`;
  try {
    const commentsRef = collection(db, 'section_feedback', checked.data.sectionId, 'comments');
    const docRef = await addDoc(commentsRef, {
      sectionId: checked.data.sectionId,
      category: checked.data.category,
      authorName: checked.data.authorName,
      message: checked.data.message,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteSectionComment(
  sectionId: FeedbackSectionId,
  commentId: string
): Promise<void> {
  if (!isDeveloperModeratorUser(auth.currentUser)) {
    throw new Error('DEVELOPER_AUTH_REQUIRED');
  }
  const path = `section_feedback/${sectionId}/comments/${commentId}`;
  try {
    await deleteDoc(doc(db, 'section_feedback', sectionId, 'comments', commentId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
