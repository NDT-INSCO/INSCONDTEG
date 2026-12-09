import { ENGINEERING_DISCIPLINES } from './academyCurriculum';
import { NDT_TEXTBOOKS } from './ndeTextbooksData';
import type { AcademyTab } from '../academyTabs';

export interface DisciplineLabLink { tab: AcademyTab; titleAr: string; titleEn: string; purposeAr: string; purposeEn: string; }

/** Canonical shared references: books are linked across disciplines, never copied. */
export const DISCIPLINE_BOOK_IDS: Readonly<Record<string, readonly string[]>> = {
  conventional_ndt: ['book-intro', 'book-vt', 'book-pt', 'book-mt', 'book-ut', 'book-rt', 'book-et'],
  ndt_advanced: ['book-paut-tofd', 'book-ae-lt', 'book-et', 'book-ut'],
  welding_inspection: ['book-welding-codes', 'book-materials', 'book-ut', 'book-vt'],
  pwht_metallurgy: ['book-materials', 'book-welding-codes'],
  api_inspection: ['book-api-integrity', 'book-materials', 'book-coating-qaqc'],
  coating_corrosion: ['book-coating-qaqc', 'book-api-integrity', 'book-materials'],
  qa_qc: ['book-intro', 'book-welding-codes', 'book-coating-qaqc'],
  asset_integrity_rope: ['book-api-integrity', 'book-materials', 'book-ae-lt', 'book-coating-qaqc'],
};

export const DISCIPLINE_LAB_LINKS: Readonly<Record<string, readonly DisciplineLabLink[]>> = {
  conventional_ndt: [
    { tab: 'rt_lab', titleAr: 'معمل التصوير الإشعاعي', titleEn: 'Radiography lab', purposeAr: 'إعداد التصوير ومراجعة الصورة', purposeEn: 'Exposure setup and image review' },
    { tab: 'sim_labs_rt', titleAr: 'معامل RT المتقدمة', titleEn: 'Advanced RT labs', purposeAr: 'تقنيات ومحاكيات التصوير', purposeEn: 'Radiographic techniques and simulators' },
    { tab: 'sim_labs_ar', titleAr: 'معمل AR/4D متعدد الطرق', titleEn: 'Multi-method AR/4D lab', purposeAr: 'مشاهد تفاعلية للطرق التقليدية', purposeEn: 'Interactive scenes for conventional methods' },
  ],
  ndt_advanced: [
    { tab: 'paut_controller', titleAr: 'وحدة تحكم PAUT', titleEn: 'PAUT controller', purposeAr: 'ضبط المسبار وقوانين البؤرة والمسح', purposeEn: 'Probe setup, focal laws and scan plans' },
    { tab: 'dac_builder', titleAr: 'بناء منحنى DAC', titleEn: 'DAC builder', purposeAr: 'المعايرة وتقييم السعة', purposeEn: 'Calibration and amplitude evaluation' },
    { tab: 'v1_v2_calibration', titleAr: 'معمل V1/V2', titleEn: 'V1/V2 calibration lab', purposeAr: 'التحقق من الكتل المرجعية', purposeEn: 'Reference block verification' },
  ],
  welding_inspection: [
    { tab: 'weld_simulator', titleAr: 'محاكي فحص اللحام', titleEn: 'Weld inspection simulator', purposeAr: 'هندسة الوصلة وعيوب اللحام', purposeEn: 'Joint geometry and weld discontinuities' },
    { tab: 'defects', titleAr: 'مختبر العيوب', titleEn: 'Defect laboratory', purposeAr: 'تمييز العيوب وتفسيرها', purposeEn: 'Discontinuity recognition and interpretation' },
  ],
  pwht_metallurgy: [
    { tab: 'pwht_curve', titleAr: 'محاكي دورة PWHT', titleEn: 'PWHT cycle simulator', purposeAr: 'منحنيات التسخين والتثبيت والتبريد', purposeEn: 'Heating, soak and cooling curves' },
    { tab: 'sim_labs_ar', titleAr: 'معمل AR/4D للمعادن', titleEn: 'Metallurgy AR/4D lab', purposeAr: 'مشاهد المعادن والمعالجة الحرارية', purposeEn: 'Metallurgy and heat-treatment scenes' },
  ],
  api_inspection: [
    { tab: 'sim_labs_rt', titleAr: 'محاكيات الفحص الموقعي', titleEn: 'Field inspection simulators', purposeAr: 'سيناريوهات فحص المعدات والأنابيب', purposeEn: 'Equipment and piping inspection scenarios' },
    { tab: 'simulation_history', titleAr: 'سجل المحاكاة', titleEn: 'Simulation history', purposeAr: 'مراجعة نتائج التدريب السابقة', purposeEn: 'Review previous practice sessions' },
  ],
  coating_corrosion: [
    { tab: 'sim_labs_ar', titleAr: 'معمل AR/4D للطلاء والتآكل', titleEn: 'Coatings and corrosion AR/4D lab', purposeAr: 'مشاهد تجهيز السطح والطلاء', purposeEn: 'Surface preparation and coating scenes' },
    { tab: 'workshops', titleAr: 'ورش التطبيق', titleEn: 'Applied workshops', purposeAr: 'تدريبات الطلاء والتآكل', purposeEn: 'Coating and corrosion exercises' },
  ],
  qa_qc: [
    { tab: 'workshops', titleAr: 'ورش الجودة والتفتيش', titleEn: 'QA/QC workshops', purposeAr: 'تطبيق ITP والتوثيق والتدقيق', purposeEn: 'ITP, documentation and audit practice' },
    { tab: 'simulation_history', titleAr: 'سجل التدريب', titleEn: 'Training history', purposeAr: 'متابعة جلسات المحاكاة', purposeEn: 'Track simulator sessions' },
  ],
  asset_integrity_rope: [
    { tab: 'sim_labs_ar', titleAr: 'معمل سلامة الأصول AR/4D', titleEn: 'Asset integrity AR/4D lab', purposeAr: 'مشاهد التآكل والأنابيب والوصول', purposeEn: 'Corrosion, piping and access scenes' },
    { tab: 'simulation_history', titleAr: 'سجل المحاكاة', titleEn: 'Simulation history', purposeAr: 'مراجعة أدلة التدريب', purposeEn: 'Review practice evidence' },
  ],
};

export function getDisciplineBookIds(disciplineId: string): readonly string[] { return DISCIPLINE_BOOK_IDS[disciplineId] ?? []; }
export function getDisciplineBooks(disciplineId: string) {
  const ids = new Set(getDisciplineBookIds(disciplineId));
  return NDT_TEXTBOOKS.filter(book => ids.has(book.id));
}
export function validateDisciplineResourceMap(): string[] {
  const errors: string[] = [];
  const disciplineIds = new Set(ENGINEERING_DISCIPLINES.map(item => item.id));
  const bookIds = new Set(NDT_TEXTBOOKS.map(book => book.id));
  for (const id of disciplineIds) {
    if (!DISCIPLINE_BOOK_IDS[id]?.length) errors.push(`No textbook links for discipline: ${id}`);
    if (!DISCIPLINE_LAB_LINKS[id]?.length) errors.push(`No lab links for discipline: ${id}`);
  }
  for (const id of Object.keys(DISCIPLINE_BOOK_IDS)) {
    if (!disciplineIds.has(id)) errors.push(`Unknown discipline in book map: ${id}`);
    for (const bookId of DISCIPLINE_BOOK_IDS[id]) if (!bookIds.has(bookId)) errors.push(`Unknown book ${bookId} linked to ${id}`);
  }
  return errors;
}
