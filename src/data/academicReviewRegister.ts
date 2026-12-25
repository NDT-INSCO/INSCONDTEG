/**
 * سجل المراجعة الفنية العلمية — Phase 1 (Scientific Confidence).
 *
 * يُرمِّز سجل المخاطر المنشور في `documentation/ACADEMY_CONTENT_AUDIT_AND_RESTRUCTURE_AR.md`
 * كبيانات قابلة للتحقق، ويمنع اعتماد أي صفحة محجوزة للفني قبل توقيع مراجع
 * وبصمة محتوى. الحالات الأربع ملزمة: Draft → Educationally reviewed →
 * Technically reviewed → Published، ولا قفزة بينها.
 *
 * قاعدة حاكمة: لا يُعرض أي حد قبول أو قيمة تشغيلية كعام دون (الكود + الإصدار
 * + البند + نطاق التطبيق: المادة/الوصلة/السماكة/الخدمة + الإجراء المعتمد).
 */

export type AcademicReviewStatus =
  | 'draft'
  | 'educationally-reviewed'
  | 'technically-reviewed'
  | 'published';

export type AcademicReviewRisk = 'critical' | 'high';

export interface AcademicReviewSource {
  ref: string;
  roleAr: string;
}

export interface AcademicReviewEntry {
  id: string;
  bookId: string;
  pageNumber: number;
  pageTitleAr: string;
  risk: AcademicReviewRisk;
  status: AcademicReviewStatus;
  /** المشكلة العلمية كما وردت في سجل التدقيق. */
  issueAr: string;
  issueEn: string;
  /** الإجراء المطلوب قبل رفع الحظر. */
  requiredActionAr: string;
  requiredActionEn: string;
  /** كل دليل قبول/تشغيل في هذه الصفحة يجب أن يحمل هذه السياقات. */
  requiredCodeContext: string[];
  /** المراجع (الأكواد/الإرشادات) التي تُطابَق منها الإصلاح. */
  sources: AcademicReviewSource[];
  /** توقيع المراجع الفني — إلزامي لرفع الحظر. */
  reviewedBy?: string;
  reviewedAt?: string;
  /** بصمة محتوى الصفحة وقت المراجعة (رقم إصدار/تغغير). */
  contentFingerprint?: string;
  /**
   * سجل تطبيق إجراء الإصلاح على نص الصفحة. وجوده لا يرفع حظر النشر:
   * رفع الحظر يتطلب reviewedBy + reviewedAt + contentFingerprint من مختص.
   */
  contentRevisedAt?: string;
  contentRevisedBy?: string;
  revisionNoteAr?: string;
  revisionNoteEn?: string;
}

/** الحد الأدنى لسياق أي ادّعاء قبول في الكتب: لا يُنشر من دونه. */
export const REQUIRED_CODE_CONTEXT_BASELINE: readonly string[] = [
  'code: اسم الكود المرجعي',
  'edition: إصدار الكود المعمول به عقداً/تشغيلياً',
  'clause: البند أو الجدول المحدد',
  'applicability: نوع المادة/الوصلة/السماكة/الخدمة',
  'procedure: الإجراء ونوع الفحص ودرجاته',
  'assumptions: الافتراضات وحدود صلاحية القيمة',
];

export const ACADEMIC_REVIEW_STATUS_LABELS: Record<
  AcademicReviewStatus,
  { ar: string; en: string }
> = {
  draft: { ar: 'مسودة — لم تُراجع فنياً', en: 'Draft — not technically reviewed' },
  'educationally-reviewed': {
    ar: 'مراجعة تعليمية — بانتظار المراجعة الفنية',
    en: 'Educationally reviewed — awaiting technical review',
  },
  'technically-reviewed': {
    ar: 'مراجعة فنية — بتوقيع مراجع',
    en: 'Technically reviewed — signed',
  },
  published: { ar: 'منشور — بعد المراجعة الفنية', en: 'Published — after technical review' },
};

/**
 * صفحات محجوزة من النشر الفني حتى المراجعة. مرقّمة بنفس ترقيم سجل
 * المخاطر في تقرير التدقيق (ACADEMY_CONTENT_AUDIT_AND_RESTRUCTURE_AR.md).
 */
export const ACADEMIC_REVIEW_REGISTER: AcademicReviewEntry[] = [
  {
    id: 'rev-et-wall-loss',
    bookId: 'book-et',
    pageNumber: 6,
    pageTitleAr: 'تقييم أنابيب المبادلات الحرارية وقرار سد الأنابيب',
    risk: 'critical',
    status: 'draft',
    issueAr:
      'تصنيف فقد الجدار إلى «أقل من 20% مقبول تماماً» و«20–39% مراقبة» لا يصلح كحد عام؛ خصائص المبادل والمصنع والخدمة ومالك المعدة تختلف فتختلف الحدود.',
    issueEn:
      'A blanket <20% wall loss "fully acceptable" / 20–39% "monitor" split cannot serve as a general limit; exchanger type, manufacturer, service and owner rules differ.',
    requiredActionAr:
      'إزالة الحكم العام، وربط القرار بمواصفة المبادل/المصنع/المادة/الخدمة ومعيار المالك، مع إحالة صريحة إلى API/ASME/TEMA المنطبقة وإصدارها.',
    requiredActionEn:
      'Remove the general ruling; tie the decision to the exchanger/manufacturer/material/service spec and owner criteria, with an explicit API/ASME/TEMA reference and edition.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'owner criteria: قرار المالك/المواصفة الخاصة'],
    sources: [
      { ref: 'TEMA (ed.)', roleAr: 'حدود صلاحية المبادلات والمواد والخدمات' },
      { ref: 'API 510 / API 571', roleAr: 'آليات التلف وحدود التقييم في الخدمة' },
      { ref: 'ASME Sec VIII Div 1', roleAr: 'إذا كان الوعاء/المبادل مؤهلاً بمقتضاه' },
    ],
  },
  {
    id: 'rev-vt-crack-rejection',
    bookId: 'book-vt',
    pageNumber: 6,
    pageTitleAr: 'حدود القبول البصري في ASME B31.3 وAWS D1.1 وAPI 1104',
    risk: 'high',
    status: 'draft',
    issueAr:
      'عبارة رفض الشروخ «في جميع الكودات» مطلقة أكثر من اللازم؛ لرفض الشروخ يلزم تحديد الكود ونوع الوصلة والخدمة وحدود القبول والإصدار.',
    issueEn:
      'Rejecting cracks "under all codes" is over-absolute; crack rejection requires the code, joint type, service, acceptance limits and edition to be stated.',
    requiredActionAr:
      'صياغة الرفض مشروطة بالكود والإصدار ونوع الوصلة والخدمة، وحذف أي تعميم شامل غير مرتبط ببند محدد.',
    requiredActionEn:
      'Condition rejection on code + edition + joint + service, and delete any blanket statement not tied to a specific clause.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'joint/service: نوع الوصلة والخدمة'],
    sources: [
      { ref: 'AWS D1.1 (ed.)', roleAr: 'جداول القبول حسب التصنيف والحمل' },
      { ref: 'ASME B31.3 (ed.)', roleAr: 'قبول الانقطاعات المفتوحة على السطح في الأنابيب' },
      { ref: 'API 1104 (ed.)', roleAr: 'قبول وصلات خطوط الأنابيب' },
      { ref: 'ISO 5817 / ISO 5816', roleAr: 'مستويات جودة اللحام البصرية' },
    ],
  },
  {
    id: 'rev-intro-lefm',
    bookId: 'book-intro',
    pageNumber: 4,
    pageTitleAr: 'معادلات جريفيث، شدة الإجهاد K_I، ومواصفة API 579',
    risk: 'critical',
    status: 'draft',
    issueAr:
      'وصف K_I وK_IC يحتاج ضبط نطاق LEFM وشروط صلاحية K_IC؛ وعبارة انتشار الشرخ «بسرعة الصوت» غير دقيقة ويجب حذفها. لا يجوز تحويل علاقة K_I إلى K_IC وحدها إلى قرار تشغيل.',
    issueEn:
      'K_I / K_IC needs LEFM scope and K_IC validity conditions; the "crack grows at the speed of sound" phrase is wrong and must be removed. K_I alone must never become an operating decision.',
    requiredActionAr:
      'حذف عبارة سرعة الصوت، وضبط نطاق LEFM وشروط قياس K_IC، وربط الاستخدام بقرارات API 579-1 المستوية 1–3 مع مدخلات قياسية.',
    requiredActionEn:
      'Delete the speed-of-sound claim, state LEFM limits and K_IC validity, and bind use to API 579-1 assessment levels with measured inputs.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'regime: نطاق الصلاحية LEFM/EPFM'],
    sources: [
      { ref: 'API 579-1/ASME FFS-1 (ed.)', roleAr: 'مستويات التقييم ومتطلبات المدخلات' },
      { ref: 'BS 7910 (ed.)', roleAr: 'إطار ميكانيكا الكسر ومسارات التقييم' },
      { ref: 'ASTM E399 / E1820', roleAr: 'شروط قياس K_IC وJ_IC المخبرية' },
    ],
  },
  {
    id: 'rev-api-rsf',
    bookId: 'book-api-integrity',
    pageNumber: 5,
    pageTitleAr: 'مصفوفة المخاطر (PoF × CoF) ومستويات تقييم الصلاحية للخدمة',
    risk: 'critical',
    status: 'draft',
    issueAr:
      'قيمة RSF = 0.90 لا تُعرض كحد قبول شامل لكل الحالات؛ يجب تحديد الجزء وآلية التلف ومستوى التقييم والإصدار والـ RSF المسموح به من التقييم المعني.',
    issueEn:
      'RSF = 0.90 must not be shown as a universal acceptance limit; part, damage mechanism, assessment level, edition and the allowed RSF of the governing assessment must be stated.',
    requiredActionAr:
      'إطارها كقيمة مثال توضيحي مشروطة، وربطها بجداول API 579-1 الجزء/الآلية/المستوى، وبيان أن الحد المسموح يحدده التقييم المعتمد.',
    requiredActionEn:
      'Reframe as a conditional worked example, tie it to API 579-1 part/mechanism/level tables, and state that the allowed limit comes from the governing assessment.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'assessment level: مستوى التقييم 1–3'],
    sources: [
      { ref: 'API 579-1/ASME FFS-1 Part 4/5', roleAr: 'الجداول الحاكمة لـ RSF حسب الآلية' },
      { ref: 'API 510 / API 570 / API 653', roleAr: 'إطار الاستخدام في الخدمة' },
    ],
  },
  {
    id: 'rev-materials-pwht',
    bookId: 'book-materials',
    pageNumber: 6,
    pageTitleAr: 'أسس PWHT والمتغيرات المؤثرة في دورة المعالجة الحرارية',
    risk: 'critical',
    status: 'draft',
    issueAr:
      'درجات حرارة ومعدلات PWHT وزمن النقع وحد الصلادة 200–225 HB ليست وصفة عامة لكل P-No 1 أو الخدمة الحاوية للكبريتيدات؛ تقييدها بالمادة والسماكة والكود والإصدار ومواصفة المشروع وISO 15156 عند انطباقها.',
    issueEn:
      'PWHT temperatures, rates, soak times and the 200–225 HB hardness cap are not a general recipe for every P-No. 1 or sour service; scope them to material, thickness, code edition, project spec and ISO 15156 where applicable.',
    requiredActionAr:
      'تحويل الجدول إلى نطاقات مشروطة لكل مادة/سماكة/كود، وإضافة مراجع ISO 15156/مشاريع صاحب العمل، وفصل المعدنية عن خدمة الكسر المائي.',
    requiredActionEn:
      'Convert the table into per-material/thickness/code conditional ranges, cite ISO 15156/owner specs, and separate metallurgy from sulfide-stress-cracking service limits.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'P-No./material: رقم المادة ونطاقها'],
    sources: [
      { ref: 'ASME Sec VIII Div 1 UG-99 / UCS-56', roleAr: 'شرائط PWHT وسماكات حسب المادة' },
      { ref: 'API RP 584 / API RP 934', roleAr: 'إرشادات المعالجة الحرارية للأوعية العالية' },
      { ref: 'ISO 15156 (NACE MR0175)', roleAr: 'حدود الصلادة في البيئات الحاوية للكبريتيدات' },
      { ref: 'AWS D1.1 / D10.10', roleAr: 'PWHT للحامات الإنشائية ومتطلبات التوزيع الحراري' },
    ],
  },
  {
    id: 'rev-materials-cui',
    bookId: 'book-materials',
    pageNumber: 5,
    pageTitleAr: 'التآكل تحت العزل CUI، التآكل الإجهادي SCC، والهجوم الهيدروجيني HTHA',
    risk: 'high',
    status: 'draft',
    issueAr:
      'نطاق درجات الحرارة ووصف ذروة CUI يحتاجان مرجعاً وإصداراً محددين؛ لا يجوز تقديمهما كحدود مطلقة لجميع مواد العزل والكسوات والخدمات.',
    issueEn:
      'The CUI temperature window and peak description need a named reference and edition; they must not read as absolute limits for all insulation, jacketing and services.',
    requiredActionAr:
      'إضافة مرجع API 571/الإصدار وبيان الافتراضات (نوع العزل، الكسوة، الموائع، المدة)، وربط نطاق الحرارة بدراسة الحالة.',
    requiredActionEn:
      'Cite API 571 edition with assumptions (insulation, jacketing, fluid, duration), and tie the temperature window to the case study.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'insulation/jacket: نوع العزل والكسوة'],
    sources: [
      { ref: 'API RP 571 (ed.)', roleAr: 'آليات التلف الحاكمة لـ CUI/SCC/HTHA' },
      { ref: 'API 510/570/653', roleAr: 'إطار الاستخدام والفحص الدوري' },
    ],
  },
  {
    id: 'rev-api-cui-scenario',
    bookId: 'book-api-integrity',
    pageNumber: 3,
    pageTitleAr: 'التآكل تحت العزل CUI، التشقق الكلوريدي SCC، وهجوم الهيدروجين HTHA',
    risk: 'high',
    status: 'draft',
    issueAr:
      'وصف CUI في مرجع آليات التلف يحتاج تقييد النطاقات الحرارية وظروفها بمراجع وإصدارات محددة، لا كحدود مطلقة لكل العزل والخدمات.',
    issueEn:
      'The CUI treatment in the damage-mechanism reference must scope temperature ranges and conditions to named references and editions, not absolute limits for all insulation and services.',
    requiredActionAr:
      'ربط كل نطاق حرارة/زمن/مادة عزل بمراجع API 571 المحددة، وتمييز الشروط التشغيلية عن الافتراضات التدريبية.',
    requiredActionEn:
      'Tie every temperature/time/insulation claim to specified API 571 references, separating operating conditions from training assumptions.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'insulation/jacket: نوع العزل والكسوة'],
    sources: [
      { ref: 'API RP 571 (ed.)', roleAr: 'النطاقات الزمنية والحرارية لـ CUI' },
      { ref: 'API RP 574 / API RP 581', roleAr: 'فحص الأنابيب وإدارة المخاطر المكمّلة' },
    ],
  },
  {
    id: 'rev-pt-acceptance',
    bookId: 'book-pt',
    pageNumber: 7,
    pageTitleAr: 'معايير ASME Sec VIII وAWS D1.1 في قبول دلالات PT',
    risk: 'high',
    status: 'draft',
    issueAr:
      'حدود قبول PT لا تُجمع من أكواد مختلفة في جدول واحد دون بيان الكود والإصدار ونوع الفحص وتعريف الدلالة ذات الصلة (relevant indication) لكل مصدر.',
    issueEn:
      'PT acceptance limits must not be merged from different codes into one table without the code, edition, examination type and each source’s definition of "relevant indication".',
    requiredActionAr:
      'فصل الجدول لكل كود مع بيان الإصدار وتعريف الدلالة ونوع الفحص (جزئي/كل مسطح)، وربط كل صف ببنده.',
    requiredActionEn:
      'Split the table per code with edition, indication definition and examination type (spot/100%), each row tied to its clause.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'examination type: جزئي/كل مسطح ودرجته'],
    sources: [
      { ref: 'ASME Sec V Art 6 (ed.)', roleAr: 'إجراءات PT وشروط الإضاءة والتنظيف' },
      { ref: 'ASME Sec VIII Div 1 App 8', roleAr: 'قبول دلالات السائل النافذ للأوعية' },
      { ref: 'ISO 23277 / AWS D1.1', roleAr: 'مستويات قبول الدلالات حسب النظام' },
    ],
  },
  {
    id: 'rev-rt-acceptance',
    bookId: 'book-rt',
    pageNumber: 6,
    pageTitleAr: 'حدود القبول والرفض في كودات ASME Sec VIII وAPI 1104',
    risk: 'high',
    status: 'draft',
    issueAr:
      'جمع حدود RT من ASME وAPI في صفحة واحدة دون تفصيل الإصدار ونوع الوصلة والخدمة والسماكة يعرض قراراً مختلطاً لا يصلح للتطبيق.',
    issueEn:
      'Merging RT acceptance from ASME and API without edition, joint type, service and thickness produces a mixed decision unusable in the field.',
    requiredActionAr:
      'تقسيم المحتوى لكل كود مع الإصدار ونطاق السماكة والخدمة، وحذف أي صف غير مربوط ببند محدد.',
    requiredActionEn:
      'Split content per code with edition, thickness and service scope; delete any row not tied to a specific clause.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'thickness/service: نطاق السماكة والخدمة'],
    sources: [
      { ref: 'ASME Sec V Art 2 (ed.)', roleAr: 'إجراءات التصوير وجودة الصورة' },
      { ref: 'ASME Sec VIII Div 1 UW-51', roleAr: 'قبول صور لحامات الأوعية' },
      { ref: 'API 1104 (ed.)', roleAr: 'قبول صور وصلات خطوط الأنابيب' },
      { ref: 'ISO 10675-1/-2', roleAr: 'مستويات قبول صور ISO المقابلة' },
    ],
  },
  {
    id: 'rev-mt-acceptance',
    bookId: 'book-mt',
    pageNumber: 6,
    pageTitleAr: 'حدود الرفض المعيارية في ASME Sec VIII وAWS D1.1',
    risk: 'high',
    status: 'draft',
    issueAr:
      'حدود رفض MT تختلف بحسب الكود والإصدار والتصنيف ونوع الفحص؛ عرضها كجدول موحد دون هذه السياقات يعمم قراراً لا يملك مرجعاً واحداً.',
    issueEn:
      'MT rejection limits differ by code edition, classification and examination type; a unified table without those contexts generalises a decision with no single referent.',
    requiredActionAr:
      'فصل الجداول لكل كود وإصدار، وبيان تعريف الدلالة ذات الصلة ونوع الفحص في كل صف.',
    requiredActionEn:
      'Split tables per code and edition, stating the relevant-indication definition and examination type per row.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'classification: تصنيف الكود وشرطه'],
    sources: [
      { ref: 'ASME Sec V Art 7 (ed.)', roleAr: 'إجراءات MT والتحقق من الحساسية' },
      { ref: 'AWS D1.1 Clause 6 (ed.)', roleAr: 'قبول دلالات MT لللحامات الإنشائية' },
      { ref: 'ISO 23278 / ISO 9934-2', roleAr: 'قبول دلالات MT في منظومة ISO' },
    ],
  },
  {
    id: 'rev-ut-acceptance',
    bookId: 'book-ut',
    pageNumber: 8,
    pageTitleAr: 'حدود الرفض المعيارية طبقاً لـ ASME وAWS وAPI',
    risk: 'high',
    status: 'draft',
    issueAr:
      'حدود قبول UT ترتبط بنوع الفحص والسماكة والكود والإصدار ودرجة الفحص (A–D)؛ جمعها في جدول واحد يخفي اختلاف الشروط بين المصادر.',
    issueEn:
      'UT acceptance depends on examination type, thickness, code edition and testing level (A–D); one combined table hides the differing conditions between sources.',
    requiredActionAr:
      'تفكيك الجدول حسب الكود (ASME/AWS/ISO/API) مع الإصدار والسماكة ودرجة الفحص، وربط كل حد ببنده.',
    requiredActionEn:
      'Rebuild the table per code (ASME/AWS/ISO/API) with edition, thickness and testing level, each limit tied to its clause.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'testing level: درجة الفحص A–D'],
    sources: [
      { ref: 'ASME Sec V Art 4 (ed.)', roleAr: 'إجراءات ومستويات فحص UT' },
      { ref: 'ISO 17640 / ISO 11666', roleAr: 'درجات الفحص ومستويات القبول المقابلة' },
      { ref: 'AWS D1.1 Clause 6 / API 1104', roleAr: 'حدود الرفض حسب النظام والتصنيف' },
      { ref: 'ASME Sec VIII Div 1 UW-51', roleAr: 'قبول لحامات الأوعية بالـ UT' },
    ],
  },
  {
    id: 'rev-welding-ncr',
    bookId: 'book-welding-codes',
    pageNumber: 7,
    pageTitleAr: 'إدارة تقارير عدم المطابقة (NCR)، هندسة الإصلاح، والتقييم للخدمة (FFS)',
    risk: 'high',
    status: 'draft',
    issueAr:
      'عبارة «إعادة الفحص بعد الإصلاح بنفس الطريقة وبمعايير متطابقة أو أشد» لا تستبدل متطلبات الفحص الإضافي أو التسلسل أو نقاط الحجز (hold points) في الكود ومتطلبات المالك.',
    issueEn:
      '“Re-examine after repair by the same method at equal or stricter criteria” does not replace additional examination, sequence or hold-point requirements of the code and owner.',
    requiredActionAr:
      'ربط إعادة الفحص بالكود والإجراء المعتمد ومتطلبات المالك، وذكر التسلسل ونقاط الحجز ومتطلبات الإشعال الحراري عند اللزوم.',
    requiredActionEn:
      'Tie re-examination to the code, approved procedure and owner requirements, stating sequence, hold points and any heat-treatment constraints.',
    requiredCodeContext: [...REQUIRED_CODE_CONTEXT_BASELINE, 'owner/hold points: متطلبات المالك ونقاط الحجز'],
    sources: [
      { ref: 'AWS D1.1 Clause 6 (ed.)', roleAr: 'متطلبات إعادة الفحص بعد الإصلاح' },
      { ref: 'ASME Sec VIII Div 1 UW-51', roleAr: 'إعادة الفحص الإشعاعي بعد الإصلاح' },
      { ref: 'API 1104 §6.3 / App C', roleAr: 'إصلاح الوصلات ومتطلبات الفحص المكمّل' },
      { ref: 'ISO 17635', roleAr: 'سلسلة الفحص حسب الجودة المطلوبة' },
    ],
  },
];

const registerIndex = new Map(
  ACADEMIC_REVIEW_REGISTER.map((entry) => [`${entry.bookId}#${entry.pageNumber}`, entry]),
);

/* ------------------------------------------------------------------ */
/* سجل تطبيق إصلاح المحتوى — لا يرفع الحظر ويظل التوقيع الفني مطلوباً */
/* ------------------------------------------------------------------ */

const EDITORIAL_PASS_DATE = '2026-12-25';
const EDITORIAL_PASS_BY = 'INSCO editorial pass (agent mode) — pending Level III sign-off';

const REVISION_NOTES: Record<string, { ar: string; en: string }> = {
  'rev-et-wall-loss': {
    ar: 'النص الحالي ينص صراحةً على عدم وجود نسبة فقد جدار عامة، والقرار مشروط بنوع المبادل والمادة وآلية التلف ومواصفة المصنع/المالك والكود.',
    en: 'Current text explicitly denies any universal wall-loss percentage and conditions the disposition on exchanger type, material, mechanism, manufacturer/owner spec and code.',
  },
  'rev-intro-lefm': {
    ar: 'حُذفت عبارة «بسرعة الصوت»، وأُضيفت شروط صلاحية النموذج وبيانات المادة والأحمال والإجهادات المتبقية؛ K_I مقابل K_IC وحدهما لا يُعد قراراً تشغيلياً.',
    en: 'Removed the speed-of-sound claim; added model validity, material, load and residual-stress conditions; K_I vs K_IC alone is not an operating decision.',
  },
  'rev-api-rsf': {
    ar: 'النص يقيد RSF = 0.90 كمثال غير عام ويقارن الحساب بـ RSFa المحدد لطريقة التقييم والجزء ومتطلبات الكود والإصدار.',
    en: 'Text scopes RSF = 0.90 as a non-universal example and compares against RSFa set by assessment method, component and code edition.',
  },
  'rev-materials-pwht': {
    ar: 'النص يشترط الكود والإصدار وP-Number والسماكة ونوع الوصلة وISO 15156 للخدمة الحامضية، وينفي صلاحية نطاق 200–225 HB كحد شامل.',
    en: 'Text requires code edition, P-Number, thickness, joint and ISO 15156 for sour service, and denies 200–225 HB as a universal limit.',
  },
  'rev-vt-crack-rejection': {
    ar: 'أُعيدت صياغة الرفض مشروطاً بالكود والإصدار ونوع الوصلة والخدمة وفئة التحميل، وأُلغيت أي عامة «لجميع الأكواد»، وحُددت قيود المحاذاة بمرجع الجدول والمواصفة.',
    en: 'Rejection reframed as conditional on code edition, joint, service and loading class; blanket all-codes phrasing removed; misalignment values tied to the governing table and spec.',
  },
  'rev-materials-cui': {
    ar: 'النص يحوّل نطاقات CUI إلى مراجعة مرجع API 571 والإجراء المعتمد للمعدة، وينفي كون النطاقات حدوداً مطلقة لجميع العزل والخدمات.',
    en: 'Text routes CUI ranges to the API 571 reference and the governing equipment procedure, denying absolute limits for all insulation and services.',
  },
  'rev-api-cui-scenario': {
    ar: 'النص يشترط مراجعة خرائط القابلية من إصدار API RP 571 المعتمد مع بيانات المادة والخدمة، وينفي الحد العالمي لدرجة الحرارة المفردة.',
    en: 'Text requires susceptibility maps from the adopted API RP 571 edition with material and service data, denying any single global temperature limit.',
  },
  'rev-pt-acceptance': {
    ar: 'أُعيد بناء الصفحة: فصل Appendix 8 عن AWS D1.1 بمصدر مستقل لكل رقم، وربط الأرقام بالإصدار المعتمد ونوع الفحص والخدمة، وتوثيق تعريف «ذات صلة» في التقرير.',
    en: 'Page rebuilt: Appendix 8 split from AWS D1.1 with an independent source per number, numbers tied to adopted edition, examination type and service, and the relevance definition recorded in the report.',
  },
  'rev-rt-acceptance': {
    ar: 'أُعيد بناء الصفحة: فصل UW-51 عن API 1104 بمصدر لكل رقم، وإسناد مدة ووسائط حفظ الأفلام للكود والإصدار والعقد بدل «متطلبات الكود» العامة، وشرط توثيق الإصدار والسماكة والخدمة.',
    en: 'Page rebuilt: UW-51 split from API 1104 with a source per number; film retention tied to code, edition and contract instead of a generic "per code"; edition/thickness/service recording required.',
  },
  'rev-mt-acceptance': {
    ar: 'حُذفت عبارتا «تحت أي ظرف» و«جميع كودات الضغط والإنشاءات»، وربط الرفض بجدول القبول وبند الفئة في القسم 6 من الإصدار المعتمد مع توثيق نوع الفحص.',
    en: 'Removed the under-any-circumstance and all-codes phrases; rejection tied to the acceptance table and class clause of Clause 6 in the adopted edition with examination type recorded.',
  },
  'rev-ut-acceptance': {
    ar: 'فصل ASME Sec VIII عن B31.3 وAWS وAPI بمصدر مستقل لكل جدول، وحُذفت عبارة «تنص الكودات العالمية»، وأُضيف شرط توثيق الإصدار والسماكة ونوع الفحص ودرجته والمواصفة.',
    en: 'ASME Sec VIII split from B31.3, AWS and API with an independent source per table; the global-codes phrasing removed; edition, thickness, examination type/level and specification recording required.',
  },
  'rev-welding-ncr': {
    ar: 'النص يربط إعادة الفحص بإجراء الإصلاح والكود ومواصفة المالك، ويستثني إغلاق NCR بأدلة موضوعية واعتمادات خطة الجودة؛ عبارة «بنفس الطريقة أو أشد» لم تعد وحدها كافية.',
    en: 'Text ties re-examination to the repair procedure, code and owner specification, and requires objective evidence plus quality-plan approvals for NCR closure; same-method-or-stricter alone is insufficient.',
  },
};

for (const entry of ACADEMIC_REVIEW_REGISTER) {
  const note = REVISION_NOTES[entry.id];
  if (!note) continue;
  entry.contentRevisedAt = EDITORIAL_PASS_DATE;
  entry.contentRevisedBy = EDITORIAL_PASS_BY;
  entry.revisionNoteAr = note.ar;
  entry.revisionNoteEn = note.en;
}

/** سجل المراجعة لصفحة كتاب محددة، أو undefined إذا لم تكن محجوزة. */
export function reviewEntryFor(bookId: string, pageNumber: number): AcademicReviewEntry | undefined {
  return registerIndex.get(`${bookId}#${pageNumber}`);
}

/**
 * الصفحة محظورة من النشر الفني ما لم تكن technicaly reviewed أو published
 * بتوقيع مراجع وبصمة محتوى مكتملة.
 */
export function isPublicationBlocked(entry: AcademicReviewEntry): boolean {
  if (entry.status === 'draft' || entry.status === 'educationally-reviewed') return true;
  return !entry.reviewedBy || !entry.reviewedAt || !entry.contentFingerprint;
}

/** كل الصفحات المحجوزة حالياً من النشر الفني. */
export function publicationBlockedEntries(): AcademicReviewEntry[] {
  return ACADEMIC_REVIEW_REGISTER.filter(isPublicationBlocked);
}

/** هل تحتاج الصفحة شارة مراجعة ظاهرة في القارئ؟ */
export function needsReviewBanner(bookId: string, pageNumber: number): boolean {
  const entry = reviewEntryFor(bookId, pageNumber);
  return Boolean(entry && isPublicationBlocked(entry));
}

export function reviewStatusLabel(status: AcademicReviewStatus, isAr: boolean): string {
  return isAr ? ACADEMIC_REVIEW_STATUS_LABELS[status].ar : ACADEMIC_REVIEW_STATUS_LABELS[status].en;
}

export function reviewRiskLabel(risk: AcademicReviewRisk, isAr: boolean): string {
  if (isAr) return risk === 'critical' ? 'خطر حرج' : 'خطر مرتفع';
  return risk === 'critical' ? 'Critical risk' : 'High risk';
}

/** تحقق تحريري: هل استوفى الإدخال متطلبات رفع الحظر؟ */
export function canLiftPublicationBlock(entry: AcademicReviewEntry): boolean {
  return (
    (entry.status === 'technically-reviewed' || entry.status === 'published') &&
    Boolean(entry.reviewedBy) &&
    Boolean(entry.reviewedAt) &&
    Boolean(entry.contentFingerprint) &&
    entry.requiredCodeContext.length >= REQUIRED_CODE_CONTEXT_BASELINE.length - 1
  );
}
