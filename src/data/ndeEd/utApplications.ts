import { NdeEdLesson } from './types.js';
import { quiz, t } from './helpers.js';

/**
 * Original INSCO supplement: practical angle-beam geometry for weld examination.
 * Draft status is intentional until reviewed by a qualified UT Level III.
 */
export const utApplicationLessons: NdeEdLesson[] = [
  {
    id: 'ut-angle-beam-location',
    curriculum: { disciplineId: 'conventional_ndt', levelId: 'level1', moduleId: 'mod_c_ut' },
    title: t('تحديد موقع الدلالات بالحزمة المائلة', 'Locating indications with angle-beam UT'),
    summary: t('تحويل مسار الصوت وزاوية الانكسار إلى إحداثيات مفهومة على وصلة اللحام.', 'Convert sound path and refracted angle into interpretable coordinates on a weld.'),
    minutes: 32,
    objectives: [
      t('التمييز بين مسار الصوت والمسافة السطحية والعمق.', 'Distinguish sound path, surface distance and depth.'),
      t('حساب الإسقاط الأفقي والعمق من مسار الصوت والزاوية.', 'Calculate horizontal projection and depth from sound path and angle.'),
      t('تفسير موقع الدلالة مع مراعاة نقطة خروج الحزمة وهندسة الوصلة.', 'Interpret indication location while accounting for beam index and joint geometry.'),
      t('تحديد متى يلزم مسح إضافي أو استخدام اتجاه مسح/حزمة مختلف.', 'Identify when additional scanning or a different beam direction is needed.'),
    ],
    sections: [
      {
        heading: t('تعريفات هندسية أساسية', 'Essential geometry terms'),
        body: t(
          'في فحص الحزمة المائلة، مسار الصوت S هو طول المسار الصوتي من نقطة خروج الحزمة إلى العاكس، بينما الزاوية θ هي زاوية الحزمة المنكسرة داخل المعدن مقاسة من العمود على السطح. في نموذج مسطح وبزاوية ثابتة: الإسقاط الأفقي x = S × sin(θ)، والعمق z = S × cos(θ). لا تخلط بين مسار الصوت والمسافة التي تحركها المسبار على سطح القطعة.',
          'In angle-beam testing, sound path S is the acoustic path length from the beam exit point to the reflector. The refracted angle θ is measured inside the material from the normal to the surface. For a flat geometry and constant angle: horizontal projection x = S × sin(θ), and depth z = S × cos(θ). Do not confuse sound path with probe travel along the component surface.'
        ),
      },
      {
        heading: t('نقطة خروج الحزمة والمرجع السطحي', 'Beam index point and surface reference'),
        body: t(
          'ابدأ بتحديد نقطة خروج الحزمة (Index/Exit Point) على الوتد باستخدام الكتلة المرجعية والطريقة المعتمدة، ثم اربط قياس المسافة السطحية بهذه النقطة لا بحافة جسم المسبار. تحقق من زاوية الوتد وسرعة الموجة وتأخير الوتد وصحة معايرة مسار الصوت. أي خطأ في نقطة الخروج أو الزاوية ينتقل مباشرة إلى إحداثيات الموقع المحسوبة.',
          'First establish the beam index/exit point on the wedge using the reference block and approved method. Reference surface-distance measurements to this point, not to the probe housing edge. Verify wedge angle, wave velocity, wedge delay and sound-path calibration. Errors in index point or angle transfer directly into calculated location coordinates.'
        ),
      },
      {
        heading: t('الانعكاسات والقفزات في اللوح', 'Legs and skips in plate geometry'),
        body: t(
          'قد ينعكس الصوت عن السطح المقابل ثم يعود إلى منطقة اللحام، مكوّناً مساراً بنصف قفزة أو قفزة كاملة. لا تستخدم معادلة الإسقاط البسيطة وحدها لتحديد موضع الدلالة بعد انعكاس غير محسوب؛ حدّد أولاً عدد الانعكاسات ومسار الحزمة بالنسبة لسمك اللوح. يجب أن يغطي المسح مناطق الجذر والوجه والحجم المتوقع للعيوب وفق رسم الوصلة وإجراء الفحص.',
          'Sound may reflect from the opposite surface and return toward the weld, creating half-skip or full-skip paths. Do not use the simple projection equation alone after an unaccounted reflection; first identify the number of reflections and the beam path relative to plate thickness. Scanning must cover the root, face and expected flaw volume according to the joint drawing and inspection procedure.'
        ),
      },
      {
        heading: t('من الإشارة إلى قرار الفحص', 'From signal to inspection decision'),
        body: t(
          'الإحداثيات المحسوبة تساعد على توجيه إعادة المسح وتوثيق موضع الدلالة، لكنها لا تثبت وحدها نوع العيب أو قبوله أو رفضه. افحص استجابة الدلالة عند تغيير موضع المسبار واتجاهه، وقارنها بمراجع المعايرة، وسجّل السعة والمسار والموقع والاتجاه وأي قيود هندسية. استخدم معايير القبول المحددة في الكود والمواصفة والعقد والإجراء المعتمد فقط.',
          'Calculated coordinates help guide rescanning and document indication location, but do not by themselves prove flaw identity or acceptance/rejection. Examine response as probe position and direction change, compare with calibration references, and record amplitude, path, location, orientation and geometric limitations. Apply only acceptance criteria specified by the governing code, specification, contract and approved procedure.'
        ),
      },
    ],
    workedExample: {
      prompt: t('أظهر الجهاز مساراً صوتياً S = 80 mm عند زاوية انكسار 60° من العمود على السطح، دون انعكاس سابق. احسب الإسقاط الأفقي والعمق التقريبي.', 'The instrument shows a sound path S = 80 mm at a refracted angle of 60° from the surface normal, with no prior reflection. Calculate the approximate horizontal projection and depth.'),
      solution: t(
        'x = 80 × sin 60° ≈ 69.3 mm. العمق z = 80 × cos 60° = 40 mm. هذه إحداثيات هندسية تقريبية من نقطة خروج الحزمة، وليست مسافة حركة المسبار على السطح. يجب التحقق من نقطة الخروج والزاوية والمعايرة وهندسة الوصلة قبل اعتماد الموقع.',
        'x = 80 × sin 60° ≈ 69.3 mm. Depth z = 80 × cos 60° = 40 mm. These are approximate geometric coordinates from the beam index point, not probe travel along the surface. Verify index point, angle, calibration and joint geometry before recording the location as final.'
      ),
    },
    exercise: {
      prompt: t('مسار الصوت 50 mm والزاوية 45° من العمود. احسب الإسقاط الأفقي والعمق.', 'Sound path is 50 mm and the angle is 45° from the normal. Calculate horizontal projection and depth.'),
      hint: t('sin 45° وcos 45° يساويان تقريباً 0.707.', 'sin 45° and cos 45° are both approximately 0.707.'),
      answer: t('الإسقاط الأفقي ≈ 35.4 mm والعمق ≈ 35.4 mm، قبل احتساب أي انعكاسات أو تصحيحات هندسية.', 'Horizontal projection ≈ 35.4 mm and depth ≈ 35.4 mm, before accounting for reflections or geometric corrections.'),
    },
    quiz: quiz(
      'ut-angle-beam-location-q1',
      'في معادلة x = S × sin(θ)، من أين تقاس الزاوية θ؟',
      'In x = S × sin(θ), from where is angle θ measured?',
      [
        ['من سطح القطعة', 'From the component surface'],
        ['من العمود على السطح داخل المادة', 'From the surface normal inside the material'],
        ['من محور المسبار الخارجي دائماً', 'Always from the external probe axis'],
        ['من اتجاه اللحام', 'From the weld direction'],
      ],
      1,
      'المعادلات هنا تستخدم زاوية الحزمة المنكسرة داخل المادة مقاسة من العمود على السطح.',
      'These equations use the refracted beam angle inside the material measured from the surface normal.',
      { category: 'understanding', difficulty: 'medium', reviewStatus: 'draft' }
    ),
    quizBank: [
      quiz(
        'ut-angle-beam-location-q2',
        'مسار الصوت 100 mm والزاوية 60° من العمود، دون انعكاس. ما العمق الهندسي؟',
        'Sound path is 100 mm at 60° from the normal, with no reflection. What is the geometric depth?',
        [
          ['50 mm', '50 mm'],
          ['86.6 mm', '86.6 mm'],
          ['100 mm', '100 mm'],
          ['173.2 mm', '173.2 mm'],
        ],
        0,
        'z = S × cos(60°) = 100 × 0.5 = 50 mm.',
        'z = S × cos(60°) = 100 × 0.5 = 50 mm.',
        { category: 'application', difficulty: 'medium', reviewStatus: 'draft' }
      ),
      quiz(
        'ut-angle-beam-location-q3',
        'لماذا يجب تحديد نقطة خروج الحزمة قبل حساب الموقع على السطح؟',
        'Why must the beam index point be established before calculating surface location?',
        [
          ['لأن حافة جسم المسبار هي دائماً نقطة خروج الحزمة', 'Because the probe housing edge is always the beam exit point'],
          ['لأن خطأ نقطة المرجع يسبب خطأً مباشراً في الإحداثيات', 'Because reference-point error directly shifts the calculated coordinates'],
          ['لأنها تلغي الحاجة إلى المعايرة', 'Because it removes the need for calibration'],
          ['لأنها تحدد قبول العيب تلقائياً', 'Because it automatically determines flaw acceptance'],
        ],
        1,
        'يجب ربط القياس بنقطة خروج الحزمة الفعلية، وليس بحافة جسم المسبار.',
        'Measurements must be referenced to the actual beam index point, not the probe housing edge.',
        { category: 'critical_thinking', difficulty: 'medium', reviewStatus: 'draft' }
      ),
    ],
    sources: ['nde-ut-angle2', 'nde-ut-weldments', 'nde-ut-calibration'],
    prerequisiteLessonIds: ['ut-principles', 'ut-beam', 'ut-calibration'],
    assumptionsAndLimits: [
      t('المعادلات تفترض مساراً مستقيماً في مادة متجانسة وزاوية انكسار معروفة، ودون انعكاس غير محسوب.', 'Equations assume a straight path in a reasonably homogeneous material, a known refracted angle and no unaccounted reflection.'),
      t('الهندسة المعقدة أو تغير السمك أو الانحناء أو اختلاف الخواص قد يتطلب رسماً شعاعياً أو حساباً متخصصاً.', 'Complex geometry, thickness changes, curvature or material variation may require ray diagrams or specialist calculation.'),
      t('الدرس تعليمي ولا يحدد إعدادات الجهاز أو مدى المسح أو معايير القبول؛ اتبع الإجراء والكود المعتمدين.', 'This is educational and does not set instrument settings, scan extent or acceptance criteria; follow the approved procedure and code.'),
    ],
    referenceTrace: [
      {
        kind: 'reading_support',
        sourceId: 'nde-ut-angle2',
        note: t('قراءة داعمة لحساب مسار الحزمة وتحديد موضع الدلالة.', 'Supporting reading for beam-path calculations and indication location.'),
      },
      {
        kind: 'reading_support',
        sourceId: 'nde-ut-weldments',
        note: t('قراءة داعمة لتطبيق الحزمة المائلة على وصلات اللحام.', 'Supporting reading for angle-beam application to weldments.'),
      },
      {
        kind: 'reading_support',
        sourceId: 'nde-ut-calibration',
        note: t('قراءة داعمة للمعايرة والكتل المرجعية؛ لا تحل محل الإجراء المعتمد.', 'Supporting reading for calibration and reference blocks; it does not replace the approved procedure.'),
      },
    ],
    governance: {
      status: 'draft',
      technicalReviewerRole: 'UT Level III / Weld UT specialist',
      lastUpdatedAt: '2026-12-05',
      changeLog: ['2026-12-05: Initial original INSCO lesson draft; technical and educational review pending.'],
    },
  },
];
