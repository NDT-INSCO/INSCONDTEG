import { NdeEdLesson } from './types.js';
import { quiz, t } from './helpers.js';

/**
 * Supplemental foundation lessons authored for INSCO.
 * They extend the common physics course without claiming certification credit.
 */
export const physicsMeasurementLessons: NdeEdLesson[] = [
  {
    id: 'phy-measurement-uncertainty',
    curriculum: { disciplineId: 'conventional_ndt', levelId: 'academic', moduleId: 'mod_c_acad_1' },
    title: t('القياس والمعايرة وعدم اليقين', 'Measurement, calibration and uncertainty'),
    summary: t('كيف نميّز بين قراءة الجهاز والقيمة الحقيقية، وكيف نوثق صلاحية القياس؟', 'Distinguish an instrument reading from the measurand and document measurement fitness.'),
    minutes: 28,
    objectives: [
      t('التمييز بين الدقة والتكرارية والانحياز وعدم اليقين.', 'Distinguish accuracy, repeatability, bias and uncertainty.'),
      t('التحقق من حالة المعايرة ومدى القياس وملاءمة دقة الجهاز.', 'Check calibration status, measurement range and instrument resolution.'),
      t('تسجيل ظروف القياس والنتيجة بطريقة قابلة للتتبع.', 'Record measurement conditions and results traceably.'),
    ],
    sections: [
      {
        heading: t('ما الذي نقيسه فعلياً؟', 'What is actually being measured?'),
        body: t(
          'ابدأ بتحديد الكمية المقاسة (Measurand) ووحدتها وطريقة القياس ونقطة القياس. قراءة شاشة الجهاز ليست وحدها دليلاً على صحة النتيجة؛ فقد تتأثر بحالة السطح، ودرجة الحرارة، وطريقة وضع المجس، والمشغل، ومدى الجهاز.',
          'Define the measurand, unit, measurement method and measurement location first. A displayed value alone does not establish a valid result; surface condition, temperature, probe placement, operator technique and instrument range can all affect it.'
        ),
      },
      {
        heading: t('الدقة والتكرارية والانحياز', 'Accuracy, repeatability and bias'),
        body: t(
          'الدقة تصف قرب النتيجة من القيمة المرجعية، والتكرارية تصف تقارب القراءات عند تكرار القياس في ظروف متشابهة، أما الانحياز فهو انحراف منهجي ثابت أو متغير عن المرجع. قد يعطي الجهاز قراءات متكررة جداً لكنها منحازة إذا كانت المعايرة غير صحيحة.',
          'Accuracy describes closeness to a reference value; repeatability describes agreement among repeated readings under similar conditions; bias is a systematic deviation from the reference. An instrument can be highly repeatable yet biased when calibration is incorrect.'
        ),
      },
      {
        heading: t('المعايرة والتحقق قبل الاستخدام', 'Calibration and pre-use verification'),
        body: t(
          'راجع رقم الجهاز وشهادة المعايرة وتاريخ الاستحقاق ونطاق المعايرة وأي قيود موثقة. نفّذ فحصاً وظيفياً أو تحققاً باستخدام مرجع مناسب وفق الإجراء المعتمد. لا تعتبر ملصق المعايرة بديلاً عن التحقق من سلامة الجهاز وملاءمته للمهمة.',
          'Check the instrument identity, calibration certificate, due date, calibrated range and documented limitations. Perform the functional or reference check required by the approved procedure. A calibration label does not replace checking instrument condition and suitability for the task.'
        ),
      },
      {
        heading: t('عدم اليقين والتقرير', 'Uncertainty and reporting'),
        body: t(
          'كل قياس عملي له مصادر عدم يقين، مثل دقة الجهاز، وتكرار القراءة، وظروف السطح والبيئة وطريقة القياس. لا تضف أرقاماً عشرية توحي بدقة غير موجودة. سجّل القيمة والوحدة والجهاز ومعرّفه وحالة المعايرة والطريقة والموضع وأي انحراف أو قيد مؤثر.',
          'Every practical measurement has uncertainty sources, including instrument resolution, reading variation, surface and environmental conditions, and method. Do not report decimal places that imply unsupported precision. Record value, unit, instrument identity, calibration status, method, location and relevant deviations.'
        ),
      },
    ],
    workedExample: {
      prompt: t('أعطى مقياس سمك ثلاث قراءات: 8.42 و8.44 و8.43 mm. ما المتوسط، وهل يثبت ذلك وحده صحة السمك؟', 'A thickness gauge gives 8.42, 8.44 and 8.43 mm. What is the mean, and does that alone prove the thickness is correct?'),
      solution: t(
        'المتوسط = (8.42 + 8.44 + 8.43) / 3 = 8.43 mm. تقارب القراءات يشير إلى تكرارية جيدة في هذه المجموعة، لكنه لا يثبت صحة القياس دون التحقق من المعايرة، والسطح، والاقتران، ومدى الجهاز، والطريقة المطلوبة.',
        'Mean = (8.42 + 8.44 + 8.43) / 3 = 8.43 mm. The close readings suggest good repeatability in this set, but do not establish accuracy without checking calibration, surface, coupling, instrument range and the required method.'
      ),
    },
    exercise: {
      prompt: t('جهاز معاير حتى 10 mm يُستخدم لقياس موضع متوقع أن يكون 14 mm. ما الإجراء الصحيح؟', 'An instrument calibrated up to 10 mm is used for a location expected to be 14 mm. What is the correct action?'),
      hint: t('قارن مجال الاستخدام بمجال المعايرة قبل قبول القراءة.', 'Compare the intended use range with the calibrated range before accepting the reading.'),
      answer: t('لا تعتمد القراءة خارج نطاق المعايرة الموثق. اختر جهازاً مناسب المدى أو اتبع إجراءً معتمداً يثبت صلاحية القياس.', 'Do not accept a reading outside the documented calibrated range. Select a suitable instrument or follow an approved method that establishes measurement validity.'),
    },
    quiz: quiz(
      'phy-measurement-uncertainty-q1',
      'قراءات متقاربة جداً من جهاز لا تزال شهادة معايرته سارية لكنها خارج نطاق المعايرة. ما الاستنتاج الصحيح؟',
      'Readings are very close, but the instrument is being used outside its calibrated range. What is the correct conclusion?',
      [
        ['القياس صحيح لأن القراءات متقاربة', 'The measurement is valid because readings agree'],
        ['التكرارية وحدها لا تثبت صلاحية القياس خارج نطاق المعايرة', 'Repeatability alone does not validate use outside the calibrated range'],
        ['يجب حذف جميع القراءات', 'All readings must be deleted'],
        ['زيادة المنازل العشرية تحل المشكلة', 'More decimal places solve the problem'],
      ],
      1,
      'التكرارية لا تعالج الانحياز أو الاستخدام خارج نطاق المعايرة الموثق.',
      'Repeatability does not correct bias or use outside the documented calibrated range.',
      { category: 'critical_thinking', difficulty: 'medium', reviewStatus: 'draft' }
    ),
    sources: ['nde-materials'],
    prerequisiteLessonIds: ['phy-waves'],
    assumptionsAndLimits: [
      t('هذا الدرس لا يحدد حدود قبول أو رفض السمك؛ المرجع هو الكود والمواصفة والإجراء المعتمد.', 'This lesson does not set thickness acceptance limits; use the governing code, specification and approved procedure.'),
      t('متطلبات المعايرة والتتبع تعتمد على نظام الجودة والعقد ونوع القياس.', 'Calibration and traceability requirements depend on the quality system, contract and measurement type.'),
    ],
    referenceTrace: [
      {
        kind: 'reading_support',
        sourceId: 'nde-materials',
        note: t('قراءة داعمة لمفاهيم المواد والقياس؛ يجب استكمالها بإجراء القياس المعتمد.', 'Supporting reading on materials and measurement concepts; supplement it with the approved measurement procedure.'),
      },
    ],
    governance: {
      status: 'draft',
      technicalReviewerRole: 'NDT Level III / Metrology specialist',
      lastUpdatedAt: '2026-12-05',
      changeLog: ['2026-12-05: Initial INSCO lesson draft; technical and educational review pending.'],
    },
  },
  {
    id: 'phy-magnetism-basics',
    curriculum: { disciplineId: 'conventional_ndt', levelId: 'academic', moduleId: 'mod_c_acad_2' },
    title: t('أساسيات المغناطيسية والخواص المغناطيسية للمواد', 'Magnetism and magnetic material properties'),
    summary: t('فهم الفيض والنفاذية والاحتفاظ المغناطيسي وعلاقتها بحدود فحص MT.', 'Understand flux, permeability and retentivity and how they affect MT capability.'),
    minutes: 30,
    objectives: [
      t('تعريف المجال والفيض المغناطيسي وخطوط الفيض.', 'Define magnetic field, magnetic flux and flux lines.'),
      t('شرح النفاذية والاحتفاظ والقوة القسرية بصورة عملية.', 'Explain permeability, retentivity and coercivity in practical terms.'),
      t('تحديد سبب قصر MT على المواد القابلة للمغنطة ferromagnetic.', 'Explain why MT is limited to ferromagnetic materials.'),
    ],
    sections: [
      {
        heading: t('المجال والفيض', 'Field and flux'),
        body: t(
          'المجال المغناطيسي منطقة تظهر فيها تأثيرات القوة المغناطيسية. الفيض يصف مقدار المجال المار خلال مساحة محددة، واتجاهه مهم عند تخطيط الفحص. في فحص الجسيمات المغناطيسية يجب أن يقطع المجال مستوى الانقطاع بزاوية مناسبة حتى يحدث تسرب فيض قابل لتكوين دلالة.',
          'A magnetic field is a region where magnetic forces act. Flux describes the field passing through a defined area, and its direction matters when planning an inspection. In magnetic particle testing, the field should cross the discontinuity plane at a suitable angle to produce detectable flux leakage.'
        ),
      },
      {
        heading: t('النفاذية والاحتفاظ والقوة القسرية', 'Permeability, retentivity and coercivity'),
        body: t(
          'النفاذية تصف سهولة استجابة المادة للمجال المغناطيسي. الاحتفاظ يصف قدرة المادة على الاحتفاظ بالمغنطة بعد إزالة المجال، والقوة القسرية ترتبط بالمجال العكسي اللازم لإزالة المغنطة المتبقية. تختلف هذه الخواص بين المواد والمعالجات الحرارية وحالة الإجهاد.',
          'Permeability describes how readily a material responds to a magnetic field. Retentivity describes how well it retains magnetization after the field is removed; coercivity relates to the reverse field needed to reduce residual magnetization. These properties vary with material, heat treatment and stress condition.'
        ),
      },
      {
        heading: t('لماذا لا يصلح MT لكل المعادن؟', 'Why MT does not work on every metal'),
        body: t(
          'يعتمد MT على إنشاء مجال مغناطيسي داخل الجزء وعلى تسرب الفيض عند الانقطاعات. لذلك يطبق على المواد الحديدية المغناطيسية مثل كثير من أنواع الفولاذ الكربوني والسبائكي. الألومنيوم والنحاس ومعظم أنواع الستانلس الأوستنيتي ليست مواد مناسبة لطريقة MT التقليدية؛ اختر طريقة NDT أخرى وفق الهدف والمادة.',
          'MT relies on establishing magnetic flux in the component and detecting leakage at discontinuities. It is therefore used on ferromagnetic materials such as many carbon and alloy steels. Aluminium, copper and most austenitic stainless steels are not suitable for conventional MT; select another NDT method based on the material and examination objective.'
        ),
      },
      {
        heading: t('اتجاه المجال وقابلية الكشف', 'Field direction and detectability'),
        body: t(
          'تكون قابلية الكشف أفضل عادة عندما يكون المجال المغناطيسي عمودياً تقريباً على اتجاه الانقطاع. إذا كان المجال موازياً للشرخ فقد يكون تسرب الفيض ضعيفاً. لهذا تستخدم اتجاهات مغنطة متعامدة أو متقاطعة وفق الإجراء، مع التحقق من كفاية المجال بمؤشر مناسب.',
          'Detectability is generally strongest when the magnetic field is approximately perpendicular to the discontinuity direction. If the field is parallel to a crack, leakage may be weak. Procedures therefore use perpendicular or intersecting magnetization directions and verify field adequacy with a suitable indicator.'
        ),
      },
    ],
    workedExample: {
      prompt: t('فحص MT على وصلة لحام طولية أظهر دلالة ضعيفة. كان اتجاه المجال موازياً تقريباً لمحور اللحام. ما الاحتمال الذي يجب مراجعته؟', 'MT on a longitudinal weld gives a weak indication. The field was approximately parallel to the weld axis. What should be reviewed?'),
      solution: t(
        'راجع اتجاه المجال بالنسبة لاتجاه الانقطاع المتوقع. قد يكون المجال غير ملائم لإظهار شرخ موازٍ لمحور اللحام؛ اتبع الإجراء لتطبيق اتجاه مغنطة مناسب ومتقاطع، وتحقق من كفاية المجال قبل تفسير النتيجة.',
        'Review field direction relative to the expected discontinuity. The field may be poorly oriented to reveal a crack parallel to the weld axis; follow the procedure for a suitable intersecting magnetization direction and verify field adequacy before interpreting the result.'
      ),
    },
    exercise: {
      prompt: t('لماذا لا يمكن استخدام MT التقليدي على جزء من الألومنيوم؟', 'Why can conventional MT not be used on an aluminium component?'),
      hint: t('فكر في الخاصية المغناطيسية المطلوبة لتكوين الفيض داخل الجزء.', 'Consider the magnetic property required to establish flux in the component.'),
      answer: t('الألومنيوم غير حديدي مغناطيسياً ولا يدعم مسار الفيض المطلوب لطريقة MT التقليدية؛ يجب اختيار طريقة مناسبة أخرى.', 'Aluminium is non-ferromagnetic and does not support the flux path required for conventional MT; another suitable method must be selected.'),
    },
    quiz: quiz(
      'phy-magnetism-basics-q1',
      'في MT، أي علاقة اتجاهية تعطي عادة أفضل قابلية لكشف انقطاع مستوٍ؟',
      'In MT, which orientation usually gives the best detectability of a planar discontinuity?',
      [
        ['المجال موازٍ تماماً لمستوى الانقطاع', 'The field is exactly parallel to the discontinuity plane'],
        ['المجال يقطع اتجاه الانقطاع بزاوية مناسبة', 'The field crosses the discontinuity direction at a suitable angle'],
        ['لا يؤثر اتجاه المجال', 'Field direction has no effect'],
        ['يجب إيقاف المجال قبل وضع الجسيمات دائماً', 'The field must always be switched off before particle application'],
      ],
      1,
      'يجب أن يقطع المجال مستوى الانقطاع ليحدث تسرب فيض قابل للكشف.',
      'The field must cross the discontinuity plane to produce detectable flux leakage.',
      { category: 'application', difficulty: 'medium', reviewStatus: 'draft' }
    ),
    sources: ['nde-mt-magnetism', 'nde-mt-principles'],
    prerequisiteLessonIds: ['phy-waves'],
    assumptionsAndLimits: [
      t('هذا درس فيزيائي تأسيسي وليس إجراء مغنطة أو تعليمات تشغيل معدات.', 'This is a foundational physics lesson, not a magnetization procedure or equipment operating instruction.'),
      t('قوة المجال واتجاهات المغنطة ومتطلبات إزالة المغنطة يجب أن تتبع الإجراء والكود المعتمدين.', 'Field strength, magnetization directions and demagnetization requirements must follow the approved procedure and code.'),
    ],
    referenceTrace: [
      {
        kind: 'reading_support',
        sourceId: 'nde-mt-magnetism',
        note: t('مرجع داعم لمبادئ المغناطيسية في NDT.', 'Supporting reference for magnetism in NDT.'),
      },
      {
        kind: 'reading_support',
        sourceId: 'nde-mt-principles',
        note: t('مرجع داعم لمبدأ تسرب الفيض في MT.', 'Supporting reference for the flux-leakage principle in MT.'),
      },
    ],
    governance: {
      status: 'draft',
      technicalReviewerRole: 'MT Level III',
      lastUpdatedAt: '2026-12-05',
      changeLog: ['2026-12-05: Initial INSCO lesson draft; technical and educational review pending.'],
    },
  },
];
