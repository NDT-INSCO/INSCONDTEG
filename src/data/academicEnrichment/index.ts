import { CORE_METHOD_ENRICHMENTS } from './coreMethods';
import { ADVANCED_METHOD_ENRICHMENTS } from './advancedMethods';
import { SUPPORTING_DISCIPLINE_ENRICHMENTS } from './supportingDisciplines';
import type { AcademicBookEnrichment, AcademicReference } from './types';

export type {
  AcademicBookEnrichment,
  AcademicDeepTopic,
  AcademicEquation,
  AcademicWorkedExample,
  AcademicPracticeProblem,
  AcademicLabProtocol,
  AcademicStandardScope,
  AcademicReference,
  AcademicGlossaryItem,
  AcademicCapstoneProject,
  AcademicExamQuestion,
} from './types';

export const ACADEMIC_BOOK_ENRICHMENTS: Record<string, AcademicBookEnrichment> = {
  ...CORE_METHOD_ENRICHMENTS,
  ...ADVANCED_METHOD_ENRICHMENTS,
  ...SUPPORTING_DISCIPLINE_ENRICHMENTS,
};

export function getAcademicEnrichment(bookId: string): AcademicBookEnrichment | undefined {
  return ACADEMIC_BOOK_ENRICHMENTS[bookId];
}

export const UNIVERSITY_CORE_REFERENCES: AcademicReference[] = [
  {
    title: 'ASM Handbook, Vol. 17: Nondestructive Evaluation and Quality Control',
    authorOrBody: 'ASM International',
    relevanceAr: 'المرجع الهندسي الأساسي لتقييم العيوب ومقارنة طرق الفحص.',
    relevanceEn: 'Primary engineering reference for NDE methods and defect evaluation.',
  },
  {
    title: 'ASNT Nondestructive Testing Handbook (3rd / 4th Edition Series)',
    authorOrBody: 'American Society for Nondestructive Testing',
    relevanceAr: 'التوسع النظري والتطبيقي المتخصص لكل طريقة فحص.',
    relevanceEn: 'Dedicated authoritative volumes across UT, RT, PT, MT, ET, VT, AE, and LT.',
  },
  {
    title: 'Handbook of Nondestructive Evaluation',
    authorOrBody: 'Charles J. Hellier',
    relevanceAr: 'ربط الأسس النظرية بالمسائل الحسابية والتطبيق الصناعي.',
    relevanceEn: 'Core theoretical fundamentals linked with practical industrial applications.',
  },
  {
    title: 'Practical Non-Destructive Testing',
    authorOrBody: 'Baldev Raj, T. Jayakumar, M. Thavasimuthu',
    relevanceAr: 'التطبيقات الصناعية وتفسير الإشارات والاختبارات المعملية.',
    relevanceEn: 'Industrial procedures, signal interpretation, and laboratory exercises.',
  },
  {
    title: 'Non-Destructive Testing Techniques',
    authorOrBody: 'Ravi Prakash',
    relevanceAr: 'شرح أكاديمي مبسط وواضح لمبادئ الفحص المختلفة.',
    relevanceEn: 'Accessible academic explanation of core NDT techniques.',
  },
  {
    title: 'Introduction to Nondestructive Testing',
    authorOrBody: 'Paul E. Mix',
    relevanceAr: 'الأساسيات الهندسية وتجهيز المواصفات واختيار الطرق.',
    relevanceEn: 'Engineering foundations and method selection criteria.',
  },
  {
    title: 'Handbook of Advanced Nondestructive Evaluation',
    authorOrBody: 'N. Ida & N. Meyendorf (Eds.)',
    relevanceAr: 'التقنيات المتقدمة: PAUT، TOFD، DR/CT، FMC/TFM.',
    relevanceEn: 'Advanced imaging, digital radiography, CT, and phased-array methods.',
  },
  {
    title: 'NPTEL Non-Destructive Testing Curriculum',
    authorOrBody: 'IIT Madras (Open Academic Benchmark)',
    relevanceAr: 'مرجع جامعي لمواءمة تسلسل المحاضرات والمعايرة وتحليل النتائج.',
    relevanceEn: 'University benchmark syllabus covering VT, PT, MT, ET, UT, AE, and RT.',
  },
  {
    title: 'M.Tech. Non-Destructive Testing Syllabus',
    authorOrBody: 'NIT Trichy (Academic Benchmark)',
    relevanceAr: 'مقارنة مرجعية للتخصصات المتقدمة ومراجع الدراسات العليا.',
    relevanceEn: 'Postgraduate NDT curriculum structure and reference benchmark.',
  },
];

export const ACADEMIC_AUDIT_STATS = (() => {
  const all = Object.values(ACADEMIC_BOOK_ENRICHMENTS);
  return {
    booksCovered: all.length,
    totalDeepTopics: all.reduce((sum, b) => sum + b.deepTopics.length, 0),
    totalWorkedExamples: all.reduce((sum, b) => sum + b.workedExamples.length, 0),
    totalPracticeProblems: all.reduce((sum, b) => sum + b.practiceProblems.length, 0),
    totalGlossaryTerms: all.reduce((sum, b) => sum + b.glossary.length, 0),
    totalExamQuestions: all.reduce((sum, b) => sum + b.examQuestions.length, 0),
    totalTargetHours: all.reduce((sum, b) => sum + b.targetStudyHours, 0),
  };
})();
