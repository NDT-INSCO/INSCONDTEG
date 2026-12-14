/**
 * Why «حفظ التعديلات» does nothing — said out loud.
 *
 * The button used to be *disabled* whenever any field failed validation, and the
 * only explanation was a line that appeared after the member had already typed
 * something. A card loaded from the database can be invalid on arrival (an old
 * sector value, a link that no longer matches, an inline photo over budget), so the
 * member met a dead button with nothing on screen explaining it — the interface
 * looked broken rather than insistent.
 *
 * This module turns the validator's list into something a person can act on: a label
 * for the field, the reason in their language, and the element to take them to.
 * Pure, so the wording and the anchor map are tested without a browser.
 */
import type { NetworkProfileFieldError } from './networkProfileForm';

export interface SaveBlocker {
  field: string;
  /** The field's name as the form shows it. */
  label: string;
  message: string;
  /** The `id` of the control to scroll to, or `''` when the field has none. */
  anchor: string;
}

export interface SaveBlockers {
  count: number;
  /** The first few reasons, in the member's language. */
  items: SaveBlocker[];
  /** One sentence for the status line under the button. */
  title: string;
  /** What to do next, in one line. */
  hint: string;
}

/** Field key → the `id` the form gives that control. */
export const PROFILE_FIELD_ANCHORS: Record<string, string> = {
  displayName: 'np-name',
  organizationName: 'np-org',
  headline: 'np-headline',
  professionalRole: 'np-role',
  sector: 'np-sector',
  city: 'np-city',
  yearsExperience: 'np-years',
  specialtyTrades: 'np-specialties',
  certifications: 'np-certs',
  availabilityStatus: 'np-availability',
  messagePolicy: 'np-msg-policy',
  bio: 'np-bio',
  photoURL: 'np-photo-url',
  bannerURL: 'np-banner-url',
  linkedInUrl: 'np-linkedin',
  profileVisibility: 'np-visibility-public',
};

export const PROFILE_FIELD_LABELS: Record<string, { ar: string; en: string }> = {
  displayName: { ar: 'الاسم الكامل', en: 'Full name' },
  organizationName: { ar: 'جهة العمل', en: 'Employer' },
  headline: { ar: 'المسمّى المختصر', en: 'Headline' },
  professionalRole: { ar: 'الدور المهني', en: 'Professional role' },
  sector: { ar: 'القطاع', en: 'Sector' },
  city: { ar: 'المدينة', en: 'City' },
  yearsExperience: { ar: 'سنوات الخبرة', en: 'Years of experience' },
  specialtyTrades: { ar: 'التخصصات', en: 'Specialties' },
  certifications: { ar: 'الشهادات', en: 'Certifications' },
  availabilityStatus: { ar: 'حالة التفرّغ', en: 'Availability' },
  messagePolicy: { ar: 'سياسة الرسائل', en: 'Message policy' },
  bio: { ar: 'النبذة', en: 'Bio' },
  photoURL: { ar: 'الصورة الشخصية', en: 'Profile photo' },
  bannerURL: { ar: 'البانر', en: 'Banner' },
  linkedInUrl: { ar: 'رابط LinkedIn', en: 'LinkedIn URL' },
  profileVisibility: { ar: 'من يرى الصفحة', en: 'Who can open the page' },
};

export function fieldLabel(field: string, isAr: boolean): string {
  const labels = PROFILE_FIELD_LABELS[field];
  if (labels) return isAr ? labels.ar : labels.en;
  // An unmapped field must still be nameable: showing its key beats showing nothing.
  return field;
}

/**
 * `limit` keeps the status line to a sentence: the rest are counted, not listed, so
 * the panel does not grow to a wall of red on an almost-empty card.
 */
export function saveBlockers(errors: NetworkProfileFieldError[], isAr: boolean, limit = 3): SaveBlockers {
  const seen = new Set<string>();
  const unique: NetworkProfileFieldError[] = [];
  for (const error of errors) {
    if (seen.has(error.field)) continue;
    seen.add(error.field);
    unique.push(error);
  }

  const items = unique.slice(0, Math.max(1, limit)).map(error => ({
    field: error.field,
    label: fieldLabel(error.field, isAr),
    message: isAr ? error.ar : error.en,
    anchor: PROFILE_FIELD_ANCHORS[error.field] ?? '',
  }));

  return {
    count: unique.length,
    items,
    title: isAr
      ? `لم يُحفظ شيء بعد: ${unique.length} ${unique.length === 1 ? 'حقل يحتاج تصحيحاً' : 'حقول تحتاج تصحيحاً'}.`
      : `Nothing was saved yet: ${unique.length} ${unique.length === 1 ? 'field needs' : 'fields need'} fixing.`,
    hint: isAr
      ? 'اضغط على اسم الحقل للانتقال إليه. لا يُحفظ أي تغيير حتى تصحّ كل الحقول.'
      : 'Tap a field name to jump to it. No change is saved until every field is valid.',
  };
}
